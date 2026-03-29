import { GuessResult, LetterState } from "@/types";

/**
 * Evaluates a guess against the answer using standard Wordle rules:
 * - Correct (green): right letter, right position
 * - Present (yellow): right letter, wrong position — but only awarded as many
 *   times as the letter appears in the answer (minus already-greened ones)
 * - Absent (grey): letter not in answer (or all occurrences already accounted for)
 */
export function evaluateGuess(guess: string, answer: string): GuessResult[] {
  const guessUpper = guess.toUpperCase();
  const answerUpper = answer.toUpperCase();
  const result: GuessResult[] = guessUpper
    .split("")
    .map((letter) => ({ letter, state: "absent" as LetterState }));

  // Track how many of each answer letter are still available for "present" marking
  const answerLetterCounts: Record<string, number> = {};
  for (const char of answerUpper) {
    answerLetterCounts[char] = (answerLetterCounts[char] ?? 0) + 1;
  }

  // First pass: mark correct letters and reduce their counts
  for (let i = 0; i < guessUpper.length; i++) {
    if (guessUpper[i] === answerUpper[i]) {
      result[i].state = "correct";
      answerLetterCounts[guessUpper[i]]--;
    }
  }

  // Second pass: mark present letters
  for (let i = 0; i < guessUpper.length; i++) {
    if (result[i].state === "correct") continue;
    const letter = guessUpper[i];
    if (answerLetterCounts[letter] && answerLetterCounts[letter] > 0) {
      result[i].state = "present";
      answerLetterCounts[letter]--;
    }
  }

  return result;
}
