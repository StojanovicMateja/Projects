import { useMemo } from "react";
import { Wallet, ShoppingCart, Users, Package, TrendingUp, AlertTriangle } from "lucide-react";
import StatsCard from "../components/layout/ui/StatsCard";
import RevenueChart from "../components/RevenueChart";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { products as initialProducts } from "../data/products";
import { initialOrders } from "../data/orders";
import { initialCustomers } from "../data/customers";
import type { Product } from "../types/product";
import type { Order } from "../types/order";
import type { Customer } from "../types/customer";

function Dashboard() {
  const [products] = useLocalStorage<Product[]>("nexus-products", initialProducts);
  const [orders] = useLocalStorage<Order[]>("nexus-orders", initialOrders);
  const [customers] = useLocalStorage<Customer[]>("nexus-customers", initialCustomers);

  const totalRevenue = useMemo(() => orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.total, 0), [orders]);
  const lowStock = products.filter((product) => product.stock < 10).length;

  const stats = [
    { title: "Total Revenue", value: `€${totalRevenue.toLocaleString("en-US")}`, change: "+12.8%", icon: Wallet },
    { title: "Total Orders", value: orders.length.toLocaleString("en-US"), change: "+8.2%", icon: ShoppingCart },
    { title: "Customers", value: customers.length.toLocaleString("en-US"), change: "+5.4%", icon: Users },
    { title: "Products", value: products.length.toLocaleString("en-US"), change: "+3.1%", icon: Package },
  ];

  return (
    <div className="space-y-8">
      <div><h1 className="text-3xl font-bold text-white">Dashboard Overview</h1><p className="mt-2 text-slate-400">Pregled poslovanja i performansi prodavnice.</p></div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => <StatsCard key={stat.title} {...stat}/>)}
      </div>
      {lowStock > 0 && <div className="flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-300"><AlertTriangle size={19}/>{lowStock} proizvoda ima manje od 10 komada na stanju.</div>}
      <RevenueChart/>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5"><div className="flex items-center gap-2 text-slate-400"><TrendingUp size={18}/> Business overview</div><p className="mt-3 text-2xl font-semibold text-white">{products.length} products</p><p className="mt-1 text-sm text-slate-500">Upravljaj zalihama na Products stranici.</p></div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5"><div className="flex items-center gap-2 text-slate-400"><ShoppingCart size={18}/> Order overview</div><p className="mt-3 text-2xl font-semibold text-white">{orders.filter((order) => order.status === "Pending").length} pending</p><p className="mt-1 text-sm text-slate-500">Prati i menjaj statuse na Orders stranici.</p></div>
      </div>
    </div>
  );
}
export default Dashboard;
