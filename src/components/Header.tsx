import { config } from "@/lib/config";

export default function Header() {
  return (
    <header className="w-full border-b border-[#3a3a3c] flex flex-col items-center pb-2">
      <div className="w-full flex items-center justify-center h-16 px-4">
        <h1 className="text-[2rem] font-bold tracking-[0.2rem] text-white uppercase select-none">
          Twordle
        </h1>
      </div>
      <p className="text-[#818384] text-sm font-semibold tracking-widest uppercase mb-1">
        {config.title}
      </p>
      <p className="text-[#818384] text-xs mt-0.5 mb-2">{config.subtitle}</p>
    </header>
  );
}
