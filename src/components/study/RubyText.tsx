"use client";

import React, { useMemo } from "react";
import { tokenizeJapanese } from "@/lib/text-helper";

interface RubyTextProps {
  text: string;
  showRuby: boolean;
  onSelectTerm?: (termKey: string) => void;
  className?: string;
}

export function RubyText({
  text,
  showRuby,
  onSelectTerm,
  className = "",
}: RubyTextProps) {
  const tokens = useMemo(() => tokenizeJapanese(text), [text]);

  return (
    <span className={`${showRuby ? "" : "hide-ruby"} ${className}`}>
      {tokens.map((tok, idx) => {
        if (tok.type === "text") {
          return <React.Fragment key={idx}>{tok.text}</React.Fragment>;
        }
        if (tok.termKey && onSelectTerm) {
          return (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTerm(tok.termKey!);
              }}
              className="term-highlight inline font-inherit text-inherit align-baseline"
              title="タップしてインドネシア語の意味を見る"
            >
              <ruby>
                {tok.text}
                <rt>{tok.reading}</rt>
              </ruby>
            </button>
          );
        }
        return (
          <ruby key={idx}>
            {tok.text}
            <rt>{tok.reading}</rt>
          </ruby>
        );
      })}
    </span>
  );
}
