import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, X } from "lucide-react";
import catIcon from "../../assets/icons8-cat-96.png";

const DISMISS_KEY = "finny-teaser-dismissed";

export function FinnyDashboardTeaser() {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore storage failures
    }
  };

  return (
    <div
      className="theme-card relative overflow-hidden rounded-2xl p-4 sm:p-5 transition-all"
      style={{
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--color-fin-accent) 14%, var(--color-fin-surface)) 0%, var(--color-fin-surface) 60%)",
        border: "1px solid rgba(255, 107, 0, 0.34)",
        boxShadow:
          "0 12px 32px -12px rgba(255, 107, 0, 0.22)",
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pr-6 sm:pr-0">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: "rgba(255, 107, 0, 0.16)",
              border: "1px solid rgba(255, 107, 0, 0.38)",
            }}
          >
            <img src={catIcon} alt="Finny AI" className="h-6 w-6 sm:h-7 sm:w-7 object-contain" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#FF6B00] text-white">
                <Sparkles size={10} />
                New
              </span>
              <h2 className="text-sm sm:text-base font-bold tracking-tight text-[var(--color-fin-text)]">
                Finny is finally here
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-fin-muted)] leading-snug">
              Your AI finance copilot for instant spending breakdowns, budget checks &amp; goal guidance.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:shrink-0">
          <Link
            to="/signin"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-all whitespace-nowrap w-full sm:w-auto"
            style={{
              background: "linear-gradient(135deg, #FF6B00 0%, #FF821C 100%)",
              boxShadow: "0 4px 16px -4px rgba(255, 107, 0, 0.55)",
            }}
          >
            Sign in to try Finny
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss Finny announcement"
        className="absolute top-3 right-3 h-7 w-7 rounded-lg flex items-center justify-center text-[var(--color-fin-muted)] hover:text-[var(--color-fin-text)] transition-colors"
      >
        <X size={15} />
      </button>
    </div>
  );
}

export function FinnySidebarTeaser({ onNavigate }) {
  return (
    <Link
      to="/signin"
      onClick={onNavigate}
      className="group block rounded-xl p-3 transition-all duration-200"
      style={{
        background:
          "linear-gradient(145deg, rgba(255, 107, 0, 0.14) 0%, rgba(255, 107, 0, 0.04) 100%)",
        border: "1px solid rgba(255, 107, 0, 0.3)",
      }}
    >
      <div className="flex items-center gap-2.5">
        <div
          className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: "rgba(255, 107, 0, 0.18)",
            border: "1px solid rgba(255, 107, 0, 0.35)",
          }}
        >
          <img src={catIcon} alt="" className="h-5 w-5 object-contain" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-[var(--color-fin-text)] truncate">
              Finny AI
            </span>
            <span className="rounded-full bg-[#FF6B00] px-1.5 py-[1px] text-[9px] font-extrabold uppercase tracking-wider text-white">
              Live
            </span>
          </div>
          <p className="text-[11px] text-[var(--color-fin-muted)] leading-tight mt-0.5">
            Sign in to chat with your finances
          </p>
        </div>
        <ArrowRight
          size={14}
          className="text-[var(--color-fin-accent)] shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}

export function FinnyAuthTeaser({ mode = "signin" }) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 mb-4"
      style={{
        background:
          "linear-gradient(135deg, rgba(255, 107, 0, 0.12) 0%, rgba(255, 107, 0, 0.03) 100%)",
        border: "1px solid rgba(255, 107, 0, 0.28)",
      }}
    >
      <div
        className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: "rgba(255, 107, 0, 0.16)" }}
      >
        <img src={catIcon} alt="" className="h-5 w-5 object-contain" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-[var(--color-fin-text)] flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#FF6B00] shrink-0" />
          <span>Finny AI is finally here</span>
        </p>
        <p className="text-[11px] text-[var(--color-fin-muted)] leading-snug mt-0.5">
          {mode === "signup"
            ? "Create an account to unlock Finny, Budgets & Goals."
            : "Sign in to chat with Finny about your spending & goals."}
        </p>
      </div>
    </div>
  );
}
