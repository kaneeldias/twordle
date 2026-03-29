"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { validateGuess, getWordLength, revealAnswer } from "./actions";
import { config } from "@/lib/config";
import { GameStatus, GuessResult, LetterState } from "@/types";
import Board from "@/components/Board";
import Keyboard from "@/components/Keyboard";
import Header from "@/components/Header";
import GameModal from "@/components/GameModal";

export default function Home() {
  const router = useRouter();
  const [wordLength, setWordLength] = useState<number>(5);
  const [guesses, setGuesses] = useState<GuessResult[][]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [letterStates, setLetterStates] = useState<Record<string, LetterState>>({});
  const [answer, setAnswer] = useState<string | undefined>(undefined);

  useEffect(() => {
    getWordLength().then(setWordLength);
  }, []);

  const showError = (msg: string) => {
    setErrorMessage(msg);
    setTimeout(() => setErrorMessage(null), 1500);
  };

  const handleKey = useCallback(
    async (key: string) => {
      if (gameStatus !== "playing") return;

      if (key === "Backspace") {
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (key === "Enter") {
        if (currentGuess.length < wordLength) {
          showError("Not enough letters");
          return;
        }

        try {
          const results = await validateGuess(currentGuess);
          const nextGuesses = [...guesses, results];
          setGuesses(nextGuesses);
          setCurrentGuess("");

          // Update letter state map (keep best state per letter)
          const statePriority: Record<LetterState, number> = {
            correct: 3,
            present: 2,
            absent: 1,
            tbd: 0,
            empty: 0,
          };
          setLetterStates((prev) => {
            const next = { ...prev };
            for (const { letter, state } of results) {
              const currentPriority = statePriority[next[letter] ?? "empty"];
              if (statePriority[state] > currentPriority) {
                next[letter] = state;
              }
            }
            return next;
          });

          const won = results.every((r) => r.state === "correct");
          if (won) {
            setTimeout(() => {
              router.push("/win");
            }, wordLength * 300 + 400);
          } else if (nextGuesses.length >= config.maxGuesses) {
            revealAnswer().then((a) => setAnswer(a));
            setTimeout(() => {
              setGameStatus("lost");
              setShowModal(true);
            }, wordLength * 300 + 400);
          }
        } catch (e) {
          showError("Something went wrong");
          console.error(e);
        }
        return;
      }

      if (/^[a-zA-Z]$/.test(key) && currentGuess.length < wordLength) {
        setCurrentGuess((g) => g + key.toUpperCase());
      }
    },
    [gameStatus, currentGuess, wordLength, guesses]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      handleKey(e.key);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleKey]);

  return (
    <main className="h-[100dvh] bg-[#121213] flex flex-col items-center overflow-hidden">
      <Header />

      {config.headerNote && (
        <p className="text-[#565758] text-xs mt-2 px-4 text-center">
          {config.headerNote}
        </p>
      )}

      {errorMessage && (
        <div className="mt-4 px-4 py-2 bg-white text-black text-sm font-bold rounded-lg shadow-lg animate-bounce-once z-40">
          {errorMessage}
        </div>
      )}

      <div className="flex-1 flex items-center justify-center w-full px-6 py-6">
        <Board
          guesses={guesses}
          currentGuess={currentGuess}
          currentRow={guesses.length}
          maxGuesses={config.maxGuesses}
          wordLength={wordLength}
        />
      </div>

      <div className="w-full max-w-[500px] mx-auto px-4 pt-4 pb-4">
        <Keyboard letterStates={letterStates} onKey={handleKey} />
      </div>

      {showModal && (
        <GameModal
          answer={answer}
          onClose={() => setShowModal(false)}
        />
      )}
    </main>
  );
}
