export const config = {
  /** The secret answer word (any length — the board adapts automatically) */
  answer: "LOVEU",
  /** Displayed in the header below the Wordle logo */
  title: "A cool-ass Wordle for Tashara",
  /** Shown as a subtitle / tagline */
  subtitle: "Happy Birthday Love 💞",
  /** Small note displayed below the header (e.g. a hint or warning). Set to "" to hide. */
  headerNote: "⚠️ All words are possible. Even if it's not a real word lol",
  /** Number of allowed guesses */
  maxGuesses: 6,
  /** Win page configuration — shown on /win after solving the puzzle */
  winPage: {
    emoji: "🎉",
    heading: "Whoaaaa",
    message: "You're soo good at this game",
    submessage: "28 years ago today... a LEGEND was born.",
    /** Additional paragraphs to display (optional) */
    extraParagraphs: [
      "On a serious note, I'm so grateful to have had the opportunity to meet you in this timeline 😘",
      "Love you so much 💞",
      "Kaneel.",
      "P.S. I can't take too much credit for this. AI helped me make this."
    ],
  },
};
