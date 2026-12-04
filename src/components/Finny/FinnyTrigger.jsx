import { useAuth } from "../../context/useAuth";
import { useFinny } from "../../context/FinnyContext";
import { shouldShowFinny } from "../../lib/finnyGating";
import catIcon from "../../assets/icons8-cat-96.png";

// Header button that opens Finny. Signed-in users only.
export default function FinnyTrigger() {
  const { user } = useAuth();
  const { open, setOpen } = useFinny();

  if (!shouldShowFinny(user)) return null;

  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      aria-label={open ? "Close Finny" : "Chat with Finny"}
      aria-expanded={open}
      aria-haspopup="dialog"
      id="finny-trigger"
      className="flex items-center gap-1.5 sm:gap-2 h-8 sm:h-9 px-2.5 lg:px-3 rounded-full text-xs sm:text-sm font-semibold transition-all shrink-0 whitespace-nowrap"
      style={{
        background: open ? "var(--color-fin-accent-soft)" : "var(--color-fin-surface-soft)",
        border: `1px solid ${open ? "var(--color-fin-accent)" : "color-mix(in srgb, var(--color-fin-accent) 28%, var(--color-fin-border))"}`,
        color: "var(--color-fin-text)",
        boxShadow: open ? "0 0 16px -4px var(--color-fin-shadow-accent)" : "none",
      }}
    >
      <img src={catIcon} alt="" className="h-4 w-4 sm:h-5 sm:w-5 object-contain" />
      <span className="hidden lg:inline">Ask Finny</span>
    </button>
  );
}
