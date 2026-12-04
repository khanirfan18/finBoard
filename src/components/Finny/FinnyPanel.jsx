import { useContext, useEffect, useRef, useState } from "react";
import { ArrowUp, X } from "lucide-react";
import { DataContext } from "../../context/DataContext";
import { useAuth } from "../../context/useAuth";
import { supabase } from "../../lib/supabaseClient";
import { buildFinnyContext } from "../../lib/finnyContext";
import catIcon from "../../assets/icons8-cat-96.png";

const MAX_INPUT = 300;

const SUGGESTIONS = [
  "How much did I spend?",
  "Top spending category?",
  "How do I upload a CSV?",
];

const GREETING = "Hi, I'm Finny. I can answer quick questions about your FinBoard data and how to use the app.";

// Messages live in component state only. Closing the panel or signing out
// unmounts it, so nothing is saved to storage or a database.
export default function FinnyPanel({ onClose, user }) {
  const { transactions, currency } = useContext(DataContext);
  const { session } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const extrasRef = useRef(null); // budgets + goals, fetched once per open

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    inputRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, error]);

  async function loadExtras() {
    if (extrasRef.current) return extrasRef.current;
    const [b, g] = await Promise.all([
      supabase.from("budgets").select("category, amount").eq("user_id", user.id),
      supabase.from("goals").select("name, target, saved_amount, deadline").eq("user_id", user.id),
    ]);
    extrasRef.current = { budgets: b.data || [], goals: g.data || [] };
    return extrasRef.current;
  }

  async function send(text) {
    const content = text.trim().slice(0, MAX_INPUT);
    if (!content || loading) return;

    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const extras = await loadExtras().catch(() => ({ budgets: [], goals: [] }));
      const context = buildFinnyContext({ user, transactions, currency, ...extras });

      const res = await fetch("/api/finny", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session?.access_token || ""}`,
        },
        body: JSON.stringify({ messages: next, context }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Finny couldn't respond. Please try again.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err.message || "Finny couldn't respond. Please try again.");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  return (
    <section
      ref={panelRef}
      role="dialog"
      aria-label="Finny, FinBoard assistant"
      className="fixed z-[60] flex flex-col overflow-hidden top-[4.25rem] right-3 w-[min(320px,calc(100vw-1.5rem))] h-[min(370px,54dvh)] rounded-2xl sm:top-[4.5rem] sm:right-5 sm:w-[340px] sm:h-[min(450px,calc(100dvh-7rem))] animate-in"
      style={{
        background: "var(--color-fin-surface)",
        border: "1px solid color-mix(in srgb, var(--color-fin-accent) 30%, var(--color-fin-border))",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55), 0 0 28px -10px var(--color-fin-shadow-accent)",
        color: "var(--color-fin-text)",
      }}
    >
      {/* Header */}
      <header
        className="flex items-center gap-2.5 px-3.5 py-2.5 shrink-0"
        style={{
          borderBottom: "1px solid var(--color-fin-border)",
          background:
            "linear-gradient(90deg, var(--color-fin-accent-soft) 0%, transparent 70%)",
        }}
      >
        <div
          className="h-8 w-8 rounded-full flex items-center justify-center shrink-0"
          style={{
            background: "var(--color-fin-accent-soft)",
            border: "1px solid color-mix(in srgb, var(--color-fin-accent) 35%, transparent)",
          }}
        >
          <img src={catIcon} alt="" className="h-5 w-5 object-contain" />
        </div>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="flex items-center gap-1.5">
            <h2 className="text-xs sm:text-sm font-bold">Finny</h2>
            <span className="rounded-full bg-[#FF6B00]/15 border border-[#FF6B00]/30 px-1.5 py-[1px] text-[9px] font-bold uppercase tracking-wider text-[#FF6B00]">
              AI
            </span>
          </div>
          <p className="text-[11px]" style={{ color: "var(--color-fin-muted)" }}>
            FinBoard copilot
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="h-7 w-7 rounded-full flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity"
        >
          <X size={16} />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-2.5" aria-live="polite">
        <Bubble role="assistant">{GREETING}</Bubble>

        {messages.length === 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="text-[11px] rounded-full px-2.5 py-1 transition-colors hover:border-[#FF6B00]/60"
                style={{
                  border: "1px solid var(--color-fin-border)",
                  background: "var(--color-fin-surface-soft)",
                  color: "var(--color-fin-text)",
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {messages.map((m, i) => (
          <Bubble key={i} role={m.role}>
            {m.content}
          </Bubble>
        ))}

        {loading && (
          <Bubble role="assistant">
            <span className="inline-flex gap-1 items-center h-4" aria-label="Finny is typing">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full animate-bounce"
                  style={{ background: "var(--color-fin-muted)", animationDelay: `${d * 120}ms` }}
                />
              ))}
            </span>
          </Bubble>
        )}

        {error && (
          <p
            role="alert"
            className="text-xs rounded-lg px-3 py-2"
            style={{ background: "rgba(239, 68, 68, 0.12)", color: "#ef4444" }}
          >
            {error}
          </p>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 px-2.5 py-2 shrink-0"
        style={{ borderTop: "1px solid var(--color-fin-border)" }}
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={MAX_INPUT}
          placeholder="Ask about your finances"
          aria-label="Message Finny"
          className="flex-1 min-w-0 rounded-full px-3.5 py-1.5 text-base sm:text-sm outline-none"
          style={{
            background: "var(--color-fin-surface-soft)",
            border: "1px solid var(--color-fin-border)",
            color: "var(--color-fin-text)",
          }}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-opacity disabled:opacity-40"
          style={{ background: "var(--color-fin-accent)", color: "#fff" }}
        >
          <ArrowUp size={16} />
        </button>
      </form>
      <p
        className="text-[10px] text-center pb-1.5 -mt-0.5 px-2"
        style={{ color: "var(--color-fin-muted)" }}
      >
        Chats aren't saved. Finny can make mistakes.
      </p>
    </section>
  );
}

function Bubble({ role, children }) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className="max-w-[85%] rounded-2xl px-3 py-1.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap break-words"
        style={
          mine
            ? { background: "var(--color-fin-accent)", color: "#fff", borderBottomRightRadius: 6 }
            : {
                background: "var(--color-fin-surface-soft)",
                border: "1px solid var(--color-fin-border)",
                color: "var(--color-fin-text)",
                borderBottomLeftRadius: 6,
              }
        }
      >
        {children}
      </div>
    </div>
  );
}
