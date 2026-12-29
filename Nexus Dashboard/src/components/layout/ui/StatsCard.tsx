import type { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
}

// Kartica prima podatke kroz props, pa se moze koristiti vise puta.
function StatsCard({ title, value, change, icon: Icon }: StatsCardProps) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{title}</p>
        <span className="rounded-lg bg-violet-500/10 p-2 text-violet-400"><Icon size={21}/></span>
      </div>
      <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{value}</h3>
      <p className="mt-2 text-sm text-emerald-400">{change} <span className="text-slate-500">this month</span></p>
    </article>
  );
}
export default StatsCard;
