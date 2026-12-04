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
      className="flex items-center gap-2 h-9 px-2 lg:px-3 rounded-full text-sm font-semibold transition-colors"
      style={{
        background: open ? "var(--color-fin-accent-soft)" : "var(--color-fin-surface-soft)",
        border: `1px solid ${open ? "var(--color-fin-accent)" : "var(--color-fin-border)"}`,
        color: "var(--color-fin-text)",
      }}
    >
      <img src={catIcon} alt="" className="h-5 w-5 object-contain" />
      <span className="hidden lg:inline">Ask Finny</span>
    </button>
  );
}
