import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white md:flex-row">
      <Sidebar/>
      <div className="flex min-w-0 flex-1 flex-col">
        <Header/>
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8"><Outlet/></main>
        <footer className="border-t border-slate-800 px-6 py-4 text-center text-xs text-slate-600">© 2026 Nexus Dashboard · Portfolio project</footer>
      </div>
    </div>
  );
}
export default MainLayout;
