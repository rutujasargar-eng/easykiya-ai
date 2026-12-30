
import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Users,
  Package,
  AlertTriangle,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Download,
  RefreshCw,
  Flower2,
  Leaf,
  Gift,
  Boxes,
  Activity,
  BarChart3
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";

const salesData = [
  { day: "Mon", revenue: 4200, orders: 18 },
  { day: "Tue", revenue: 5800, orders: 24 },
  { day: "Wed", revenue: 4900, orders: 21 },
  { day: "Thu", revenue: 7200, orders: 32 },
  { day: "Fri", revenue: 6500, orders: 29 },
  { day: "Sat", revenue: 8900, orders: 41 },
  { day: "Sun", revenue: 10500, orders: 48 }
];

const productData = [
  { name: "Puja Kits", sales: 145 },
  { name: "Flower Garlands", sales: 120 },
  { name: "Fresh Flowers", sales: 105 },
  { name: "Green Leaves", sales: 78 },
  { name: "Torans", sales: 55 }
];

const categoryData = [
  { name: "Puja Kits", value: 38, color: "#214b3a" },
  { name: "Flowers", value: 28, color: "#c47c42" },
  { name: "Garlands", value: 20, color: "#8caa83" },
  { name: "Others", value: 14, color: "#d8c6a5" }
];

const forecastData = [
  { day: "Mon", actual: 45, forecast: 48 },
  { day: "Tue", actual: 52, forecast: 55 },
  { day: "Wed", actual: 48, forecast: 51 },
  { day: "Thu", actual: 65, forecast: 62 },
  { day: "Fri", actual: 60, forecast: 67 },
  { day: "Sat", actual: null, forecast: 78 },
  { day: "Sun", actual: null, forecast: 85 }
];

const inventoryData = [
  {
    name: "Fresh Marigold Flowers",
    category: "Fresh Flowers",
    stock: 8,
    minimum: 20,
    status: "Low Stock",
    icon: Flower2
  },
  {
    name: "Green Mango Leaves",
    category: "Puja Essentials",
    stock: 12,
    minimum: 25,
    status: "Low Stock",
    icon: Leaf
  },
  {
    name: "Premium Puja Kits",
    category: "Puja Kits",
    stock: 42,
    minimum: 15,
    status: "Healthy",
    icon: Gift
  },
  {
    name: "Festival Torans",
    category: "Decorations",
    stock: 6,
    minimum: 15,
    status: "Low Stock",
    icon: Package
  }
];

const insights = [
  {
    title: "Weekend demand opportunity",
    description:
      "Demo analysis suggests higher order demand on weekends. Consider preparing additional flower and puja kit inventory.",
    type: "Opportunity",
    color: "green"
  },
  {
    title: "Fresh flower inventory",
    description:
      "Marigold stock is below the demo minimum threshold. Review replenishment before the next delivery cycle.",
    type: "Inventory Alert",
    color: "amber"
  },
  {
    title: "Puja kits are performing well",
    description:
      "Puja kits have the highest sales in this sample dataset. Consider featuring them in promotional bundles.",
    type: "Product Insight",
    color: "blue"
  }
];

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

function StatCard({
  title,
  value,
  change,
  icon: Icon,
  positive = true,
  subtitle
}) {
  return (
    <div className="rounded-2xl border border-[#e9e7dd] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div className="rounded-xl bg-[#eaf0e9] p-2.5 text-[#214b3a]">
          <Icon size={21} />
        </div>
      </div>

      <h3 className="mt-5 text-2xl font-bold text-[#214b3a]">
        {value}
      </h3>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">

        <span
          className={`flex items-center gap-1 font-semibold ${
            positive ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}

          {change}
        </span>

        <span className="text-gray-400">
          {subtitle}
        </span>

      </div>
    </div>
  );
}

function DashboardTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
      <p className="mb-2 text-sm font-semibold text-gray-700">
        {label}
      </p>

      {payload.map((item) => (
        <p
          key={item.dataKey}
          className="text-sm"
          style={{ color: item.color }}
        >
          {item.name}:{" "}
          {item.dataKey === "revenue"
            ? formatCurrency(item.value)
            : item.value}
        </p>
      ))}
    </div>
  );
}

export default function BusinessDashboard() {
  const [period, setPeriod] = useState("7 Days");
  const [lastUpdated, setLastUpdated] = useState("Just now");

  const multiplier = useMemo(() => {
    if (period === "30 Days") return 4;
    if (period === "90 Days") return 12;
    return 1;
  }, [period]);

  const totalRevenue = 48000 * multiplier;
  const totalOrders = 213 * multiplier;
  const averageOrder = Math.round(totalRevenue / totalOrders);

  const handleRefresh = () => {
    setLastUpdated("Just refreshed");
  };

  const handleExport = () => {
    const rows = [
      ["Metric", "Demo Value"],
      ["Revenue", totalRevenue],
      ["Orders", totalOrders],
      ["Average Order Value", averageOrder],
      ...productData.map((product) => [
        product.name,
        product.sales
      ])
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "easykiya-demo-business-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#203b31]">

      {/* Navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9e7dd] bg-white px-5 py-4 md:px-10">

        <a href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-[#214b3a] p-2.5 text-white">
            <Flower2 size={23} />
          </div>

          <div>
            <h2 className="text-lg font-bold">
              easykiya<span className="text-[#c47c42]">AI</span>
            </h2>

            <p className="text-[10px] tracking-widest text-gray-400">
              BUSINESS INTELLIGENCE
            </p>
          </div>
        </a>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <a href="/" className="text-gray-500 hover:text-[#214b3a]">
            Home
          </a>

          <a href="/puja" className="text-gray-500 hover:text-[#214b3a]">
            EasyPuja
          </a>

          <span className="rounded-lg bg-[#eaf0e9] px-3 py-2 font-semibold text-[#214b3a]">
            Intelligence
          </span>
        </div>

      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">

        {/* Header */}
        <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#b4773d]">
              <Activity size={17} />
              BUSINESS OVERVIEW
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              EasyKiya Intelligence
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Understand sales, monitor product performance and explore
              demand forecasts through your business analytics dashboard.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              className="rounded-xl border border-[#e4e1d7] bg-white px-4 py-3 text-sm outline-none focus:border-[#214b3a]"
            >
              <option>7 Days</option>
              <option>30 Days</option>
              <option>90 Days</option>
            </select>

            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 rounded-xl border border-[#e4e1d7] bg-white px-4 py-3 text-sm font-semibold hover:bg-[#f4f5ef]"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={handleExport}
              className="flex items-center gap-2 rounded-xl bg-[#214b3a] px-4 py-3 text-sm font-semibold text-white hover:bg-[#173b2d]"
            >
              <Download size={16} />
              Export
            </button>

          </div>

        </section>

        {/* Demo data notice */}
        <div className="mb-7 flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center">

          <div className="flex items-center gap-2 font-bold text-amber-800">
            <AlertTriangle size={18} />
            DEMO DATA
          </div>

          <p className="text-xs leading-5 text-amber-800">
            This dashboard uses illustrative sample data for demonstration.
            These figures are not actual EasyKiya business records.
            Connect authorised business data for real analytics.
          </p>

          <span className="text-xs text-amber-700 sm:ml-auto">
            Updated: {lastUpdated}
          </span>

        </div>

        {/* KPI Cards */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Revenue"
            value={formatCurrency(totalRevenue)}
            change="+12.8%"
            subtitle="vs previous period"
            icon={IndianRupee}
          />

          <StatCard
            title="Total Orders"
            value={totalOrders.toLocaleString("en-IN")}
            change="+8.4%"
            subtitle="vs previous period"
            icon={ShoppingBag}
          />

          <StatCard
            title="Average Order Value"
            value={formatCurrency(averageOrder)}
            change="+4.2%"
            subtitle="vs previous period"
            icon={TrendingUp}
          />

          <StatCard
            title="Customer Activity"
            value="186"
            change="+6.5%"
            subtitle="sample active customers"
            icon={Users}
          />

        </section>

        {/* Sales Chart */}
        <section className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-3">

          <div className="rounded-2xl border border-[#e9e7dd] bg-white p-5 shadow-sm xl:col-span-2">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="text-lg font-bold">
                  Sales Performance
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Illustrative daily revenue trend
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#214b3a]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#214b3a]" />
                Revenue
              </div>

            </div>

            <div className="h-[280px] w-full">

              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData}>

                  <defs>
                    <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#214b3a" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#214b3a" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#eee"
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#888" }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: "#888" }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />

                  <Tooltip content={<DashboardTooltip />} />

                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="#214b3a"
                    strokeWidth={3}
                    fill="url(#revenueFill)"
                  />

                </AreaChart>
              </ResponsiveContainer>

            </div>

          </div>

          {/* Category chart */}
          <div className="rounded-2xl border border-[#e9e7dd] bg-white p-5 shadow-sm">

            <h2 className="text-lg font-bold">
              Sales by Category
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Sample category distribution
            </p>

            <div className="mt-3 h-[210px]">

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {categoryData.map((item) => (
                      <Cell
                        key={item.name}
                        fill={item.color}
                      />
                    ))}
                  </Pie>

                  <Tooltip formatter={(value) => `${value}%`} />

                </PieChart>
              </ResponsiveContainer>

            </div>

            <div className="space-y-3">

              {categoryData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-xs"
                >

                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="text-gray-600">
                      {item.name}
                    </span>
                  </div>

                  <span className="font-semibold">
                    {item.value}%
                  </span>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Product Performance and Forecast */}
        <section className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

          <div className="rounded-2xl border border-[#e9e7dd] bg-white p-5 shadow-sm">

            <div className="mb-5">
              <h2 className="text-lg font-bold">
                Top Selling Products
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Sample units sold by product
              </p>
            </div>

            <div className="h-[280px]">

              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={productData}
                  layout="vertical"
                  margin={{ left: 15, right: 15 }}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                  />

                  <XAxis type="number" hide />

                  <YAxis
                    dataKey="name"
                    type="category"
                    width={100}
                    tick={{ fontSize: 11, fill: "#666" }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="sales"
                    name="Units sold"
                    fill="#214b3a"
                    radius={[0, 6, 6, 0]}
                    barSize={23}
                  />

                </BarChart>
              </ResponsiveContainer>

            </div>

          </div>

          {/* Forecast */}
          <div className="rounded-2xl border border-[#e9e7dd] bg-white p-5 shadow-sm">

            <div className="mb-5 flex items-center gap-3">

              <div className="rounded-xl bg-[#f8eee0] p-2.5 text-[#b4773d]">
                <TrendingUp size={20} />
              </div>

              <div>
                <h2 className="text-lg font-bold">
                  Demand Forecasting
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Illustrative demand prediction
                </p>
              </div>

            </div>

            <div className="mb-3 flex flex-wrap gap-4 text-xs">

              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#214b3a]" />
                Actual demand
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#c47c42]" />
                Forecast
              </span>

            </div>

            <div className="h-[250px]">

              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="actual"
                    name="Actual demand"
                    stroke="#214b3a"
                    fill="#214b3a"
                    fillOpacity={0.10}
                    strokeWidth={2}
                  />

                  <Area
                    type="monotone"
                    dataKey="forecast"
                    name="Forecast"
                    stroke="#c47c42"
                    fill="#c47c42"
                    fillOpacity={0.08}
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />

                </AreaChart>
              </ResponsiveContainer>

            </div>

            <p className="mt-2 rounded-lg bg-[#f8f7f2] p-3 text-xs leading-5 text-gray-600">
              Sample forecast indicates potentially higher demand toward the weekend.
              Actual forecasting requires historical order data.
            </p>

          </div>

        </section>

        {/* Inventory */}
        <section className="mb-8 rounded-2xl border border-[#e9e7dd] bg-white p-5 shadow-sm">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="text-lg font-bold">
                Inventory Monitoring
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Sample stock levels and reorder thresholds
              </p>
            </div>

            <span className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
              <AlertTriangle size={15} />
              3 Low Stock Alerts
            </span>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[600px] text-left text-sm">

              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-400">
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Current Stock</th>
                  <th className="pb-3 font-medium">Minimum Stock</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>

                {inventoryData.map((item) => {
                  const Icon = item.icon;

                  return (
                    <tr
                      key={item.name}
                      className="border-b border-gray-50 last:border-0"
                    >

                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-[#eaf0e9] p-2 text-[#214b3a]">
                            <Icon size={18} />
                          </div>

                          <span className="font-semibold">
                            {item.name}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 text-gray-500">
                        {item.category}
                      </td>

                      <td className="py-4 font-semibold">
                        {item.stock}
                      </td>

                      <td className="py-4 text-gray-500">
                        {item.minimum}
                      </td>

                      <td className="py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.status === "Healthy"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

        </section>

        {/* AI Insights */}
        <section className="mb-8 rounded-2xl bg-[#214b3a] p-6 text-white shadow-sm md:p-8">

          <div className="mb-6 flex flex-wrap items-center gap-3">

            <div className="rounded-xl bg-white/10 p-3 text-[#e7bc82]">
              <Sparkles size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                AI Business Insights
              </h2>

              <p className="mt-1 text-xs text-white/60">
                Example recommendations based on the sample dashboard data
              </p>
            </div>

            <span className="ml-auto rounded-full bg-white/10 px-3 py-1 text-xs text-[#e7bc82]">
              Demo Insights
            </span>

          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {insights.map((insight) => (
              <div
                key={insight.title}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
              >

                <span
                  className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold ${
                    insight.color === "amber"
                      ? "bg-amber-100 text-amber-800"
                      : insight.color === "blue"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {insight.type}
                </span>

                <h3 className="mt-4 font-bold">
                  {insight.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/70">
                  {insight.description}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* Footer */}
        <footer className="pb-8 pt-2 text-center text-xs text-gray-400">
          © 2026 EasyKiya Intelligence · AI-Powered Business Analytics Prototype
        </footer>

      </main>
    </div>
  );
}
