"use client";

import { useEffect, useRef, useState } from "react";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const BOT_WEBHOOK = "https://n8n-f2ty.srv1670697.hstgr.cloud/webhook/autojukti-bot";
const MESSENGER = "https://m.me/atuojukt";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Assalamu alaikum! Ami AutoJukti assistant. Service, dam ba automation nia ja janar ache, jiggesh korun. / Ask me anything about our services.",
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open, busy]);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    const history = msgs.slice(1);
    setMsgs((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch(BOT_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      if (!res.ok) throw new Error("bad status");
      const data = await res.json();
      const reply = String(data.reply || "").trim();
      if (!reply) throw new Error("empty");
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMsgs((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Dukkhito, ekhon ami reply dite parchi na. Messenger-e message din, team reply dibe: " +
            MESSENGER,
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Chat with AutoJukti assistant"
          className="fixed bottom-5 right-5 z-[70] h-16 w-16 overflow-hidden rounded-full shadow-[0_0_35px_-5px_#6418C8] ring-2 ring-[#6418C8]/60 transition hover:scale-105"
        >
          <img src={`${BP}/brand/bot-logo.jpg`} alt="AutoJukti assistant" className="h-full w-full object-cover" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-[70] flex h-[min(560px,calc(100dvh-40px))] w-[min(380px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl bg-[#0b0430] text-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/15">
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#321080] to-[#6418C8] px-4 py-3">
            <img
              src={`${BP}/brand/bot-logo.jpg`}
              alt=""
              className="h-11 w-11 rounded-full object-cover ring-2 ring-white/40"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold leading-tight">AutoJukti Assistant</p>
              <p className="truncate text-xs text-white/75">Smart Automation for Smart Business</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full px-2 py-1 text-xl leading-none text-white/85 hover:bg-white/10"
            >
              ×
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-[#6418C8] px-3.5 py-2.5 text-sm leading-relaxed"
                      : "max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2.5 text-sm leading-relaxed"
                  }
                >
                  {m.content}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2.5 text-sm text-white/70">
                  Likha hocche…
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 border-t border-white/10 px-3 py-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
              placeholder="Message likhun…"
              className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#32D9E8]"
            />
            <button
              onClick={send}
              disabled={busy}
              className="shrink-0 rounded-full bg-[#FF9B42] px-4 py-2.5 text-sm font-semibold text-[#1d0b00] transition hover:brightness-110 disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
