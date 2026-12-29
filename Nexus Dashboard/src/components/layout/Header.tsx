import { useLocation } from "react-router-dom";
import { Bell, Search, UserRound } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/": "Dashboard", "/products": "Products", "/orders": "Orders",
  "/customers": "Customers", "/settings": "Settings",
};

function Header() {
  const location = useLocation();
  const title = pageTitles[location.pathname] ?? "Nexus";
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-slate-900/80 px-4 py-4 sm:px-6">
      <div><h2 className="text-xl font-semibold text-white">{title}</h2><p className="text-xs text-slate-500">Nexus Management Platform</p></div>
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 sm:flex"><Search size={17} className="text-slate-400"/><span className="text-sm text-slate-500">Nexus Dashboard</span></div>
        <button type="button" aria-label="Notifications" className="text-slate-400 transition hover:text-white"><Bell size={20}/></button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600"><UserRound size={19} className="text-white"/></div>
      </div>
    </header>
  );
}
export default Header;
