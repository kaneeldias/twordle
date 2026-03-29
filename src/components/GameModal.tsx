interface GameModalProps {
  answer?: string;
  onClose: () => void;
}

export default function GameModal({ answer, onClose }: GameModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="bg-[#1a1a1b] border border-[#3a3a3c] rounded-2xl px-12 py-14 max-w-md w-full mx-4 text-center shadow-2xl flex flex-col items-center gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-7xl">😔</div>
        <h2 className="text-3xl font-bold text-white uppercase tracking-widest">
          Game Over
        </h2>
        {answer && (
          <p className="text-[#818384] text-base">
            The word was{" "}
            <span className="text-white font-bold uppercase">{answer}</span>
          </p>
        )}
      </div>
    </div>
  );
}
