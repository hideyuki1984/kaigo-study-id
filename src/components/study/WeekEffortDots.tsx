"use client";

import type { DailyActivity } from "@/types/study";

interface WeekEffortDotsProps {
  dailyCounts: DailyActivity[];
  compact?: boolean;
}

export function WeekEffortDots({ dailyCounts, compact = false }: WeekEffortDotsProps) {
  return (
    <div className="grid grid-cols-7 gap-1.5">
      {dailyCounts.map((d) => {
        const tone =
          d.count >= 10
            ? "bg-teal-700 text-white border-teal-700"
            : d.count >= 5
            ? "bg-teal-500 text-white border-teal-500"
            : d.count > 0
            ? "bg-teal-100 text-teal-900 border-teal-200"
            : "bg-slate-50 text-slate-400 border-slate-200/80";

        return (
          <div key={d.date} className="flex flex-col items-center gap-1">
            <div
              className={`w-full ${
                compact ? "h-7" : "h-9"
              } rounded-lg border flex items-center justify-center text-xs font-bold tabular-nums transition-colors ${tone} ${
                d.isToday ? "ring-2 ring-teal-600/30 ring-offset-1" : ""
              }`}
              title={`${d.date}: ${d.count}問`}
            >
              {d.count > 0 ? d.count : "·"}
            </div>
            <span
              className={`text-xs ${
                d.isToday ? "font-bold text-teal-700" : "text-slate-400"
              }`}
            >
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
