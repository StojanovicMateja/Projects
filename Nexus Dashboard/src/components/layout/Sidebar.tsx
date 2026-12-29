import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, Settings } from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Orders", path: "/orders", icon: ShoppingCart },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Settings", path: "/settings", icon: Settings },
];

function Sidebar() {
  return (
    <aside className="w-full shrink-0 border-b border-slate-800 bg-slate-900 p-4 md:min-h-screen md:w-64 md:border-b-0 md:border-r md:p-5">
      <div className="mb-4 flex items-center justify-between md:mb-10"><h1 className="text-2xl font-bold tracking-wider text-violet-400">NEXUS</h1><span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 md:hidden">Admin</span></div>
      <nav className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return <NavLink key={item.path} to={item.path} end={item.path === "/"} className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors md:px-4 md:py-3 ${isActive ? "bg-violet-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>
            <Icon size={19}/><span>{item.name}</span>
          </NavLink>;
        })}
      </nav>
    </aside>
  );
}
export default Sidebar;
