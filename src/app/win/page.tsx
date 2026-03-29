"use client";

import { config } from "@/lib/config";
import confetti from "canvas-confetti";
import { useEffect } from "react";

function fireConfetti() {
  const duration = 4000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 1 },
      colors: ["#538d4e", "#b59f3b", "#ffffff", "#ff6b6b", "#ffd93d"],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 1 },
      colors: ["#538d4e", "#b59f3b", "#ffffff", "#ff6b6b", "#ffd93d"],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
}

export default function WinPage() {
  const { winPage } = config;

  useEffect(() => {
    fireConfetti();
  }, []);

  return (
    <main className="min-h-[100dvh] bg-[#121213] flex items-center justify-center px-6 py-12">
      <div className="max-w-lg w-full text-center flex flex-col items-center gap-8">
        <div className="text-8xl">{winPage.emoji}</div>

        <h1 className="text-4xl font-bold text-white uppercase tracking-widest">
          {winPage.heading}
        </h1>

        <p className="text-[#538d4e] font-bold text-2xl leading-relaxed">
          {winPage.message}
        </p>

        <p className="text-[#818384] text-lg leading-relaxed">
          {winPage.submessage}
        </p>

        {winPage.extraParagraphs.map((text, i) => (
          <p key={i} className="text-[#818384] text-base leading-relaxed">
            {text}
          </p>
        ))}
      </div>
    </main>
  );
}
