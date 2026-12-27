"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/** Scroll reveal (once), scroll variables, light-up words. Mounted once in the layout. */
export function ScrollEffects() {
  const path = usePathname();
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
      const root = document.documentElement;
      const sp = max > 0 ? scrollY / max : 0;
      root.style.setProperty("--sp", String(sp));
      const label = document.getElementById("rail-pct");
      if (label) label.textContent = `${Math.round(sp * 100)}%`;
      document.querySelectorAll(".rail-dot").forEach((d, i) => d.classList.toggle("on", sp * 8 >= i + 0.5 || i === 0));
      document.querySelectorAll<HTMLElement>("[data-p]").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.bottom < 0 || b.top > vh) return;
        const p = still ? 1 : Math.max(0, Math.min(1, (vh - b.top) / (vh * 0.5 + b.height * 0.5)));
        el.style.setProperty("--p", p.toFixed(3));
        const words = el.querySelectorAll(".lw");
        words.forEach((w, i) => w.classList.toggle("on", i < p * words.length * 1.15));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, [path]);
  return null;
}

export function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let i = 0;
      setN(0);
      const id = setInterval(() => { setN(++i); if (i >= to) clearInterval(id); }, Math.max(30, 700 / to));
    });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

const script = [
  { who: "post", text: "Comment: “price?”" },
  { who: "bot", text: "Thanks for your interest! I sent you the details in Messenger." },
  { who: "bot", text: "Which service do you need? আপনার নাম ও নম্বর দিন।" },
  { who: "user", text: "Rahim (demo), 01XXXXXXXXX" },
  { who: "bot", text: "ধন্যবাদ! Our team will contact you soon." },
  { who: "card", text: "New lead saved" },
] as const;

/** Looping demonstration of comment → DM → form → lead saved. Not real customer data. */
export function ChatDemo({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState<number>(script.length);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval> | undefined;
    let i = 1;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) { setN(i); id = setInterval(() => { i = i >= script.length + 2 ? 1 : i + 1; setN(i); }, 1300); }
    });
    io.observe(ref.current!);
    return () => { io.disconnect(); clearInterval(id); };
  }, []);
  return (
    <div ref={ref} className={`glass relative w-full p-4 text-left ${compact ? "max-w-sm" : "max-w-md"}`} role="img" aria-label="Demonstration: a comment triggers a Messenger reply, details are collected and a lead is saved">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-3 text-xs text-white/60">
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_2px_#22D3EE]" />Messenger automation</span>
        <span className="rounded-full border border-white/15 px-2 py-0.5">Demo animation</span>
      </div>
      {/* every bubble keeps its space so the page never jumps */}
      <div className="flex flex-col gap-2 text-sm" aria-hidden="true">
        {script.map((m, i) => {
          const show = i < n;
          const base = `transition duration-500 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`;
          if (m.who === "card")
            return (
              <div key={i} className={`${base} mt-1 flex items-center gap-3 rounded-2xl border border-cyan/40 bg-cyan/10 p-3`}>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan text-ink">✓</span>
                <span><b className="block">{m.text}</b><span className="text-xs text-white/60">Name · phone · interest — team notified</span></span>
              </div>
            );
          return (
            <div key={i} className={`${base} max-w-[85%] rounded-2xl px-3.5 py-2 ${m.who === "bot" ? "self-start rounded-bl-sm bg-white/10" : m.who === "user" ? "self-end rounded-br-sm bg-gradient-to-r from-violet to-blue" : "self-end rounded-br-sm border border-white/15 text-white/80"}`}>
              {m.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}
