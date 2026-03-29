import { LetterState } from "@/types";
import clsx from "clsx";

interface KeyboardProps {
  letterStates: Record<string, LetterState>;
  onKey: (key: string) => void;
}

const ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
];

const keyStateStyles: Partial<Record<LetterState, string>> = {
  correct: "bg-[#538d4e] text-white border-[#538d4e]",
  present: "bg-[#b59f3b] text-white border-[#b59f3b]",
  absent: "bg-[#3a3a3c] text-[#818384] border-[#3a3a3c]",
};

export default function Keyboard({ letterStates, onKey }: KeyboardProps) {
  return (
    <div className="flex flex-col gap-[8px] w-full max-w-[500px] px-2">
      {ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className="flex justify-center gap-[6px]">
          {row.map((key) => {
            const isWide = key === "ENTER" || key === "⌫";
            const state = letterStates[key];
            const stateClass = state ? keyStateStyles[state] : undefined;

            return (
              <button
                key={key}
                onClick={() => onKey(key === "⌫" ? "Backspace" : key === "ENTER" ? "Enter" : key)}
                className={clsx(
                  "flex items-center justify-center rounded font-bold uppercase",
                  "h-[58px] cursor-pointer select-none transition-colors duration-150",
                  "text-[clamp(0.6rem,3vw,0.875rem)]",
                  isWide ? "flex-[1.5] min-w-0" : "flex-1 min-w-0",
                  stateClass ?? "bg-[#818384] text-white"
                )}
                aria-label={key}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
