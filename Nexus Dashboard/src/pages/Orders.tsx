import { useMemo, useState } from "react";
import { Search, Download, RefreshCw } from "lucide-react";
import { initialOrders } from "../data/orders";
import type { Order, OrderStatus } from "../types/order";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";
import { fetchApiOrders } from "../services/api";

const statuses: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
const selectClass = "rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none focus:border-violet-500";

function Orders() {
  const [orders, setOrders] = useLocalStorage<Order[]>("nexus-orders", initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const visibleOrders = useMemo(() => orders.filter((order) =>
    `${order.id} ${order.customer}`.toLowerCase().includes(search.toLowerCase()) &&
    (statusFilter === "All" || order.status === statusFilter)
  ), [orders, search, statusFilter]);

  // Status se cuva u localStorage-u preko useLocalStorage hook-a.
  const updateStatus = (id: number, status: OrderStatus) => {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
    showToast("Status porudzbine je azuriran.");
  };

  const importOrders = async () => {
    setLoading(true);
    try {
      const carts = await fetchApiOrders();
      const mapped: Order[] = carts.map((cart) => ({
        id: 200000 + cart.id,
        customer: `API customer #${cart.userId}`,
        date: new Date().toISOString().slice(0, 10),
        total: cart.total,
        status: "Processing",
        items: cart.totalProducts,
      }));
      setOrders((current) => {
        const ids = new Set(current.map((order) => order.id));
        return [...current, ...mapped.filter((order) => !ids.has(order.id))];
      });
      showToast(`Ucitano ${mapped.length} demo porudzbina.`);
    } catch {
      showToast("Neuspesno ucitavanje porudzbina sa API-ja.", "error");
    } finally {
      setLoading(false);
    }
  };

  const statusStyle: Record<OrderStatus, string> = {
    Pending: "bg-amber-500/10 text-amber-400",
    Processing: "bg-sky-500/10 text-sky-400",
    Shipped: "bg-violet-500/10 text-violet-400",
    Delivered: "bg-emerald-500/10 text-emerald-400",
    Cancelled: "bg-red-500/10 text-red-400",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-white">Orders</h1><p className="mt-2 text-slate-400">Pregled i upravljanje porudzbinama.</p></div>
        <button type="button" onClick={importOrders} disabled={loading} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white hover:bg-slate-700 disabled:opacity-50"><Download size={17}/>{loading ? "Ucitavanje..." : "Import API orders"}</button>
      </div>
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap gap-3">
          <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3"><Search size={17} className="text-slate-400"/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order or customer..." className="w-full bg-transparent py-3 text-sm text-white outline-none"/></div>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className={selectClass}><option value="All">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="border-b border-slate-800 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-4">Order</th><th className="px-4 py-4">Customer</th><th className="px-4 py-4">Date</th><th className="px-4 py-4">Items</th><th className="px-4 py-4">Total</th><th className="px-4 py-4">Status</th></tr></thead>
            <tbody>{visibleOrders.map((order) => <tr key={order.id} className="border-b border-slate-800/70 text-sm text-white last:border-0">
              <td className="px-4 py-4 font-medium">#{order.id}</td><td className="px-4 py-4">{order.customer}</td><td className="px-4 py-4 text-slate-400">{order.date}</td><td className="px-4 py-4">{order.items}</td><td className="px-4 py-4">€{order.total.toLocaleString("en-US")}</td>
              <td className="px-4 py-4"><select aria-label={`Status porudzbine ${order.id}`} value={order.status} onChange={(event) => updateStatus(order.id, event.target.value as OrderStatus)} className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyle[order.status]}`}>{statuses.map((status) => <option key={status} value={status} className="bg-slate-900 text-white">{status}</option>)}</select></td>
            </tr>)}</tbody>
          </table>
          {visibleOrders.length === 0 && <p className="py-10 text-center text-sm text-slate-500">Nema porudzbina za zadate kriterijume.</p>}
        </div>
      </section>
      <p className="flex items-center gap-2 text-xs text-slate-500"><RefreshCw size={13}/> Promene statusa se automatski cuvaju u ovom browseru.</p>
    </div>
  );
}
export default Orders;
