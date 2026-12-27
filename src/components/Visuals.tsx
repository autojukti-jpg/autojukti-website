/** Placeholder frame until real Student Tools screenshots are added (see README). */
export function ShotFrame({ label }: { label: string }) {
  return (
    <figure className="frame">
      <div className="flex gap-1.5 border-b border-white/10 p-3" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /><i className="h-2.5 w-2.5 rounded-full bg-white/25" /></div>
      <div className="grid aspect-video place-items-center bg-[radial-gradient(circle_at_50%_40%,#32108099,transparent_70%)] p-4 text-center text-white/60">
        <span>Screenshot placeholder<br /><b className="text-white">{label}</b></span>
      </div>
      <figcaption className="sr-only">{label} screenshot placeholder</figcaption>
    </figure>
  );
}

export function Hex({ size, className = "", delay = 0 }: { size: number; className?: string; delay?: number }) {
  return (
    <svg className={`hexa ${className}`} style={{ animationDelay: `${delay}s` }} width={size} height={size * 1.15} viewBox="0 0 100 115" aria-hidden="true">
      <path d="M50 0L100 28.75L50 57.5L0 28.75Z" fill="#48a5ff" opacity=".8" />
      <path d="M0 28.75L50 57.5V115L0 86.25Z" fill="#238BFF" opacity=".55" />
      <path d="M100 28.75L50 57.5V115L100 86.25Z" fill="#321080" opacity=".85" />
      <ellipse cx="34" cy="78" rx="13" ry="8" fill="#32D9E8" opacity=".55" style={{ filter: "blur(6px)" }} />
    </svg>
  );
}

export function Star() {
  return (
    <svg className="star h-[min(90vw,520px)] w-[min(90vw,520px)]" viewBox="-100 -100 200 200" aria-hidden="true">
      <path d="M0-100C8-30 30-8 100 0C30 8 8 30 0 100C-8 30-30 8-100 0C-30-8-8-30 0-100Z" fill="#238BFF" opacity=".55" transform="rotate(12)" />
      <path d="M0-92C7-28 28-7 92 0C28 7 7 28 0 92C-7 28-28 7-92 0C-28-7-7-28 0-92Z" fill="#32D9E8" opacity=".6" />
      <path d="M0-70C4-18 18-4 70 0C18 4 4 18 0 70C-4 18-18 4-70 0C-18-4-4-18 0-70Z" fill="#fff" />
    </svg>
  );
}
