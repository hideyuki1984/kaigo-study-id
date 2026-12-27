import { execSync } from "node:child_process";

function run(cmd) {
  console.log(`[vercel-build] Running: ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
}

run("npx prisma generate");

const dbUrl = process.env.DATABASE_URL?.trim() ?? "";
if (dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://")) {
  console.log("[vercel-build] PostgreSQL DATABASE_URL detected. Syncing schema with prisma db push...");
  run("npx prisma db push --skip-generate");
} else {
  console.log("[vercel-build] Skipping prisma db push (PostgreSQL DATABASE_URL not configured yet).");
}

run("npx next build");
