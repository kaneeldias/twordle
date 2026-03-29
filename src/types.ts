export type LetterState = "correct" | "present" | "absent" | "empty" | "tbd";

export interface GuessResult {
  letter: string;
  state: LetterState;
}

export type GameStatus = "playing" | "won" | "lost";

export interface GameState {
  guesses: GuessResult[][];
  currentGuess: string;
  gameStatus: GameStatus;
  wordLength: number;
  maxGuesses: number;
}
