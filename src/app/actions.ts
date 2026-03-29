"use server";

import { evaluateGuess } from "@/lib/gameLogic";
import { config } from "@/lib/config";
import { GuessResult } from "@/types";

export async function validateGuess(guess: string): Promise<GuessResult[]> {
  return evaluateGuess(guess, config.answer);
}

export async function getWordLength(): Promise<number> {
  return config.answer.length;
}

export async function revealAnswer(): Promise<string> {
  return config.answer.toUpperCase();
}


