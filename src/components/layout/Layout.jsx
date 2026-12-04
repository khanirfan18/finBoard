import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import Finny from "../Finny/Finny";
import { FinnyProvider } from "../../context/FinnyContext";

export default function Layout() {
  const { authError, clearAuthError } = useAuth();

  return (
    <FinnyProvider>
    <div className="drawer lg:drawer-open theme-shell h-[100dvh] overflow-hidden">
      <input id="mobile-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col flex-1 min-w-0 h-[100dvh] overflow-hidden">
        <Header />
        {authError && (
          <div className="px-3 sm:px-5 md:px-8 pt-3 sm:pt-4">
            <div className="auth-alert auth-alert--error" role="alert" aria-live="polite">
              <span>⚠</span>
              <span>{authError}</span>
              <button onClick={clearAuthError} className="auth-alert-close" aria-label="Dismiss auth error">
                ✕
              </button>
            </div>
          </div>
        )}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-5 md:p-8 pb-24 sm:pb-8">
          <Outlet />
        </main>
      </div> 
      <div className="drawer-side z-50">
        <label htmlFor="mobile-drawer" aria-label="close sidebar" className="drawer-overlay"></label> 
        <Sidebar />
        </div>
      <Finny />
    </div>
    </FinnyProvider>
  );
}

