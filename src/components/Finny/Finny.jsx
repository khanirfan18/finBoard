import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useAuth } from "../../context/useAuth";
import { shouldShowFinny } from "../../lib/finnyGating";
import FinnyPanel from "./FinnyPanel";

export default function Finny() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Signed-in users only. Signing out unmounts the panel and drops the chat.
  if (!shouldShowFinny(user)) return null;

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Chat with Finny"
          className="fixed z-40 bottom-5 right-5 h-14 w-14 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
          style={{
            background:
              "linear-gradient(135deg, var(--color-fin-accent) 0%, var(--color-fin-accent-strong) 100%)",
            color: "#fff",
            boxShadow: "0 8px 24px var(--color-fin-shadow-accent)",
          }}
        >
          <MessageCircle size={26} strokeWidth={2} />
        </button>
      )}
      {isOpen && <FinnyPanel onClose={() => setIsOpen(false)} user={user} />}
    </>
  );
}
