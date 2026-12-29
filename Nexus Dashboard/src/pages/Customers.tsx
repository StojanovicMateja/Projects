import { useMemo, useState } from "react";
import { Download, Mail, Phone, Search, Users } from "lucide-react";
import { initialCustomers } from "../data/customers";
import type { Customer } from "../types/customer";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";
import { fetchApiCustomers } from "../services/api";

function Customers() {
  const [customers, setCustomers] = useLocalStorage<Customer[]>("nexus-customers", initialCustomers);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const visibleCustomers = useMemo(() => customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.company}`.toLowerCase().includes(search.toLowerCase())
  ), [customers, search]);

  // Uvozimo korisnike sa demo API-ja i mapiramo ih u nas Customer tip.
  const importCustomers = async () => {
    setLoading(true);
    try {
      const users = await fetchApiCustomers();
      const mapped: Customer[] = users.map((user) => ({
        id: 100000 + user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        phone: user.phone,
        company: user.company?.name ?? "—",
        totalSpent: 0,
      }));
      setCustomers((current) => {
        const ids = new Set(current.map((customer) => customer.id));
        return [...current, ...mapped.filter((customer) => !ids.has(customer.id))];
      });
      showToast(`Ucitano ${mapped.length} korisnika sa demo API-ja.`);
    } catch {
      showToast("Neuspesno ucitavanje korisnika sa API-ja.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-white">Customers</h1><p className="mt-2 text-slate-400">Pregled kupaca i njihovih kontakt podataka.</p></div>
        <button type="button" onClick={importCustomers} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white hover:bg-slate-700 disabled:opacity-50"><Download size={17}/>{loading ? "Ucitavanje..." : "Import API customers"}</button>
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4"><Search size={18} className="text-slate-400"/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search customers..." className="w-full bg-transparent py-4 text-sm text-white outline-none"/></div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visibleCustomers.map((customer) => (
          <article key={customer.id} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div className="mb-4 flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-500/15 text-violet-300"><Users size={20}/></div><div className="min-w-0"><h2 className="truncate font-semibold text-white">{customer.name}</h2><p className="truncate text-xs text-slate-500">{customer.company}</p></div></div>
            <div className="space-y-2 text-sm text-slate-400"><p className="flex items-center gap-2 break-all"><Mail size={15}/>{customer.email}</p><p className="flex items-center gap-2"><Phone size={15}/>{customer.phone}</p></div>
            <div className="mt-5 border-t border-slate-800 pt-4"><p className="text-xs text-slate-500">Total spent</p><p className="mt-1 text-xl font-semibold text-white">€{customer.totalSpent.toLocaleString("en-US")}</p></div>
          </article>
        ))}
      </div>
      {visibleCustomers.length === 0 && <div className="rounded-xl border border-slate-800 bg-slate-900 py-12 text-center text-sm text-slate-500">Nema kupaca za zadatu pretragu.</div>}
      <p className="text-xs text-slate-500">{visibleCustomers.length} od {customers.length} kupaca</p>
    </div>
  );
}
export default Customers;
