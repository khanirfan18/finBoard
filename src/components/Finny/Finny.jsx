import { useAuth } from "../../context/useAuth";
import { useFinny } from "../../context/FinnyContext";
import { shouldShowFinny } from "../../lib/finnyGating";
import FinnyPanel from "./FinnyPanel";

// Renders the chat window. The open/close button lives in the header (FinnyTrigger).
// Signing out unmounts the panel, which drops the in-memory chat.
export default function Finny() {
  const { user } = useAuth();
  const { open, setOpen } = useFinny();

  if (!shouldShowFinny(user) || !open) return null;

  return <FinnyPanel onClose={() => setOpen(false)} user={user} />;
}
