import { GuessResult, LetterState } from "@/types";
import Tile from "./Tile";

interface BoardProps {
  guesses: GuessResult[][];
  currentGuess: string;
  currentRow: number;
  maxGuesses: number;
  wordLength: number;
}

export default function Board({
  guesses,
  currentGuess,
  currentRow,
  maxGuesses,
  wordLength,
}: BoardProps) {
  // Tile size: fill available width (with padding+gaps) but cap at 62px
  const gapPx = 5;
  const paddingPx = 48;
  const tileSize = `min(62px, (100vw - ${paddingPx}px - ${(wordLength - 1) * gapPx}px) / ${wordLength})`;

  return (
    <div className="flex flex-col items-center" style={{ gap: `${gapPx}px` }}>
      {Array.from({ length: maxGuesses }, (_, row) => {
        const isActive = row === currentRow;
        const submitted = guesses[row];
        const guessStr = isActive
          ? currentGuess
          : submitted
            ? submitted.map((r) => r.letter).join("")
            : "";

        return (
          <div key={row} className="flex" style={{ gap: `${gapPx}px` }}>
            {Array.from({ length: wordLength }, (_, col) => {
              const letter = guessStr[col] ?? "";
              let state: LetterState = "empty";
              if (submitted) {
                state = submitted[col]?.state ?? "absent";
              } else if (isActive && letter) {
                state = "tbd";
              }

              return (
                <Tile
                  key={col}
                  letter={letter || undefined}
                  state={state}
                  revealDelay={col * 300}
                  size={tileSize}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
