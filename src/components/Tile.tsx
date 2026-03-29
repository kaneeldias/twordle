import { LetterState } from "@/types";
import clsx from "clsx";
import { useEffect, useState } from "react";

interface TileProps {
  letter?: string;
  state: LetterState;
  revealDelay?: number;
  size: string;
}

const stateStyles: Record<LetterState, string> = {
  empty: "border-2 border-[#3a3a3c] text-white",
  tbd: "border-2 border-[#565758] text-white",
  correct: "bg-[#538d4e] border-2 border-[#538d4e] text-white",
  present: "bg-[#b59f3b] border-2 border-[#b59f3b] text-white",
  absent: "bg-[#3a3a3c] border-2 border-[#3a3a3c] text-white",
};

export default function Tile({ letter, state, revealDelay = 0, size }: TileProps) {
  const isRevealed = state === "correct" || state === "present" || state === "absent";

  const [colorVisible, setColorVisible] = useState(false);
  useEffect(() => {
    if (!isRevealed) {
      setColorVisible(false);
      return;
    }
    const t = setTimeout(() => setColorVisible(true), revealDelay + 250);
    return () => clearTimeout(t);
  }, [isRevealed, revealDelay]);

  const displayState = isRevealed && !colorVisible ? "tbd" : state;

  return (
    <div
      className={clsx(
        "flex items-center justify-center",
        "font-bold uppercase select-none",
        isRevealed ? "tile-flip" : "",
        stateStyles[displayState]
      )}
      style={{
        width: `calc(${size})`,
        height: `calc(${size})`,
        fontSize: `calc(${size} * 0.5)`,
        ...(isRevealed ? ({ "--delay": `${revealDelay}ms` } as React.CSSProperties) : {}),
      }}
      aria-label={letter ? `${letter}, ${state}` : "empty"}
    >
      {letter ?? ""}
    </div>
  );
}

