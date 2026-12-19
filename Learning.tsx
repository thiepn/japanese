import React from "react";
export function LessonMeter({
  index,
  total,
}: {
  index: number;
  total: number;
}) {
  const lang = document.documentElement.lang;
  const label =
    lang === "ko"
      ? "현재 문항"
      : lang === "de"
        ? "Aktuelle Aufgabe"
        : "Current question";
  return total > 0 ? (
    <progress
      className="lesson-meter"
      aria-label={label}
      max={total}
      value={Math.min(index + 1, total)}
    />
  ) : null;
}
