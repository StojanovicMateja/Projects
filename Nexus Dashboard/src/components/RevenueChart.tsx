
import { useState } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// MESECNI PODACI
// Svaki objekat predstavlja jedan mesec i prihod.
const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 26000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 35000 },
  { month: "Jul", revenue: 31000 },
  { month: "Aug", revenue: 42000 },
  { month: "Sep", revenue: 38000 },
  { month: "Oct", revenue: 48000 },
  { month: "Nov", revenue: 45000 },
  { month: "Dec", revenue: 56000 },
];

// GODISNJI PODACI
// Svaki objekat predstavlja jednu godinu i prihod.
const yearlyData = [
  { month: "2021", revenue: 180000 },
  { month: "2022", revenue: 245000 },
  { month: "2023", revenue: 320000 },
  { month: "2024", revenue: 385000 },
  { month: "2025", revenue: 440000 },
  { month: "2026", revenue: 520000 },
];

// Glavna komponenta za prikaz grafikona.
function RevenueChart() {

  // useState pamti trenutno izabrani period.
  // Pocetna vrednost je "monthly".
  // TypeScript dozvoljava samo "monthly" ili "yearly".
  const [period, setPeriod] = useState<"monthly" | "yearly">(
    "monthly"
  );

  // Funkcija se izvrsava kada kliknemo Monthly.
  const handleMonthly = () => {
    setPeriod("monthly");
  };

  // Funkcija se izvrsava kada kliknemo Yearly.
  const handleYearly = () => {
    setPeriod("yearly");
  };

  // Ako je period monthly, koristimo mesecne podatke.
  // U suprotnom koristimo godisnje podatke.
  const chartData =
    period === "monthly" ? revenueData : yearlyData;

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">

      {/* NASLOV GRAFIKONA */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">
          Revenue Overview
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Monthly and yearly revenue performance
        </p>
      </div>

      {/* DUGMAD ZA IZBOR PERIODA */}
      <div className="mb-6 flex gap-2">

        {/* Dugme za mesecni prikaz */}
        <button
          type="button"
          onClick={handleMonthly}
          aria-pressed={period === "monthly"}
          className={`cursor-pointer rounded-lg px-4 py-2 text-sm transition ${
            period === "monthly"
              ? "bg-violet-600 text-white"
              : "bg-slate-800 text-slate-400 hover:text-white"
          }`}
        >
          Monthly
        </button>

        {/* Dugme za godisnji prikaz */}
        <button
          type="button"
          onClick={handleYearly}
          aria-pressed={period === "yearly"}
          className={`cursor-pointer rounded-lg px-4 py-2 text-sm transition ${
            period === "yearly"
              ? "bg-violet-600 text-white"
              : "bg-slate-800 text-slate-400 hover:text-white"
          }`}
        >
          Yearly
        </button>
      </div>

      {/* KONTEJNER GRAFIKONA */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">

          {/* chartData se menja kada promenimo period */}
          <LineChart
            data={chartData}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >

            {/* Mrezne linije */}
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#334155"
              vertical={false}
            />

            {/* Horizontalna osa - meseci ili godine */}
            <XAxis
              dataKey="month"
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
            />

            {/* Vertikalna osa - vrednosti prihoda */}
            <YAxis
              stroke="#94a3b8"
              tickLine={false}
              axisLine={false}
              tickFormatter={(value: number) =>
                `€${value / 1000}k`
              }
            />

            {/* Prikazuje iznos kada predjemo misem */}
            <Tooltip
              formatter={(value) =>
                `€${Number(value ?? 0).toLocaleString("en-US")}`
              }
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#fff",
              }}
            />

            {/* Ljubicasta linija prihoda */}
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />

          </LineChart>
        </ResponsiveContainer>
      </div>

    </section>
  );
}

export default RevenueChart;
