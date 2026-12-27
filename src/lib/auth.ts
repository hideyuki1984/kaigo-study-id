export const SESSION_COOKIE_NAME = "kaigo_study_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 14; // 14日間

export type UserRole = "ADMIN" | "STUDENT";

export interface SessionPayload {
  role: UserRole;
  loginId: string;
  displayName: string;
  studentId?: string;
  exp: number;
}

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET?.trim() ||
    process.env.APP_LOGIN_PASSWORD?.trim() ||
    ""
  );
}

// care-app と同じ環境変数名で管理者アカウントを判定
export function isAdminAuthConfigured(): boolean {
  return Boolean(process.env.APP_LOGIN_PASSWORD?.trim());
}

export function getExpectedAdminLoginId(): string {
  return process.env.APP_LOGIN_ID?.trim() || "staff";
}

export function getAdminDisplayName(): string {
  return process.env.APP_STAFF_NAME?.trim() || "管理者";
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded =
    str.replace(/-/g, "+").replace(/_/g, "/") +
    "=".repeat((4 - (str.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function signHmac(message: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

function timingSafeEqualString(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function createSessionToken(params: {
  role: UserRole;
  loginId: string;
  displayName: string;
  studentId?: string;
}): Promise<string> {
  const secret = getAuthSecret();
  if (!secret) {
    throw new Error("AUTH_SECRET または APP_LOGIN_PASSWORD が未設定です。");
  }
  const payload: SessionPayload = {
    role: params.role,
    loginId: params.loginId,
    displayName: params.displayName,
    studentId: params.studentId,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const payloadB64 = toBase64Url(
    new TextEncoder().encode(JSON.stringify(payload))
  );
  const signature = await signHmac(payloadB64, secret);
  return `${payloadB64}.${signature}`;
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<SessionPayload | null> {
  if (!token) return null;
  const secret = getAuthSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;

  try {
    const expectedSig = await signHmac(payloadB64, secret);
    if (!timingSafeEqualString(providedSig, expectedSig)) return null;

    const decoded = new TextDecoder().decode(fromBase64Url(payloadB64));
    const payload = JSON.parse(decoded) as SessionPayload;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    if (payload.role !== "ADMIN" && payload.role !== "STUDENT") {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function verifyAdminCredentials(
  loginId: string,
  password: string
): boolean {
  const expectedPassword = process.env.APP_LOGIN_PASSWORD?.trim();
  if (!expectedPassword) return false;
  const expectedId = getExpectedAdminLoginId();
  return (
    timingSafeEqualString(loginId.trim(), expectedId) &&
    timingSafeEqualString(password, expectedPassword)
  );
}

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE_SECONDS,
};
