"use client";

interface DotsNavProps {
  total: number;
  active: number;
  onChange: (i: number) => void;
}

export default function DotsNav({ total, active, onChange }: DotsNavProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onChange(i)}
          aria-label={`Slide ${i + 1}`}
          className={`h-[6px] rounded-full transition-all duration-300 ${
            i === active
              ? "w-5 bg-white/90"
              : "w-[6px] bg-white/40"
          }`}
        />
      ))}
    </div>
  );
}
