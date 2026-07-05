import { useAdminNotifications } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import {
  Bell,
  CheckCircle,
  DollarSign,
  Package,
  Search,
  Settings,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const juneData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  orders: Math.floor(50 + Math.random() * 400 + (i === 17 ? 200 : 0)),
  revenue: Math.floor(20000 + Math.random() * 100000 + (i === 17 ? 40000 : 0)),
}));
juneData[17].orders = 450;
juneData[17].revenue = 112000;

const categoryData = [
  { name: "Textiles", orders: 4200, fill: "#4A90E2" },
  { name: "Electronics", orders: 1800, fill: "#22C55E" },
  { name: "Raw Materials", orders: 1500, fill: "#F59E0B" },
  { name: "Furniture", orders: 745, fill: "#8B5CF6" },
];

const revenueSourceData = [
  { name: "Web App", revenue: 820000, fill: "#4A90E2" },
  { name: "Retail Partners", revenue: 430000, fill: "#22C55E" },
  { name: "B2B Clients", revenue: 200000, fill: "#F59E0B" },
];

const metrics = [
  {
    label: "TOTAL ORDERS",
    value: "8,245",
    change: "+22%",
    positive: true,
    icon: ShoppingCart,
  },
  {
    label: "TOTAL REVENUE",
    value: "₹14,50,000",
    change: "+28%",
    positive: true,
    icon: DollarSign,
  },
  {
    label: "AVG ORDER VALUE",
    value: "₹1,759",
    change: "-3%",
    positive: false,
    icon: Package,
  },
  {
    label: "NEW CUSTOMERS",
    value: "1,512",
    change: "+15%",
    positive: true,
    icon: Users,
  },
  {
    label: "FULFILLMENT RATE",
    value: "99.1%",
    change: "+0.8%",
    positive: true,
    icon: CheckCircle,
  },
];

// ─── Components ──────────────────────────────────────────────────────────────

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; dataKey: string }>;
  label?: number;
}) => {
  if (active && payload && payload.length) {
    const orders = payload.find((p) => p.dataKey === "orders")?.value ?? 0;
    const revenue = payload.find((p) => p.dataKey === "revenue")?.value ?? 0;
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-xs font-medium text-foreground mb-1">Day {label}</p>
        <p className="text-xs" style={{ color: "#4A90E2" }}>
          {orders} orders
        </p>
        <p className="text-xs" style={{ color: "#22C55E" }}>
          ₹{revenue.toLocaleString("en-IN")}
        </p>
      </div>
    );
  }
  return null;
};

const MetricCard = ({
  label,
  value,
  change,
  positive,
  icon: Icon,
  index,
}: {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ElementType;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.08 }}
    className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-smooth relative overflow-hidden"
    data-ocid={`admin_dashboard.metric_card.${index + 1}`}
  >
    <div className="flex items-start justify-between mb-3">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <div className="p-1.5 rounded-md bg-muted">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
    <p className="font-display text-2xl font-bold text-foreground mb-2">
      {value}
    </p>
    <div
      className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
        positive
          ? "bg-emerald-500/10 text-emerald-400"
          : "bg-destructive/10 text-destructive"
      }`}
    >
      {positive ? (
        <TrendingUp className="h-3 w-3" />
      ) : (
        <TrendingDown className="h-3 w-3" />
      )}
      {change}
    </div>
  </motion.div>
);

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  const { data: notifications = [] } = useAdminNotifications();
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState("");

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div
      className="flex flex-col min-h-screen bg-background text-foreground"
      data-ocid="admin_dashboard.page"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border/40 bg-card">
        <h1 className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
          Admin Panel — Business Overview
        </h1>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div
            className="relative hidden md:block"
            data-ocid="admin_dashboard.search_input"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search orders, users..."
              className="pl-9 pr-4 py-2 bg-muted/50 border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 transition-smooth"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Notifications */}
          <button
            type="button"
            className="relative p-2 rounded-lg border border-border bg-card hover:bg-muted/50 transition-smooth"
            aria-label="Notifications"
            data-ocid="admin_dashboard.notification_bell_button"
          >
            <Bell className="h-4 w-4 text-foreground" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center border-2 border-card">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Settings */}
          <button
            type="button"
            className="p-2 rounded-lg border border-border bg-card hover:bg-muted/50 transition-smooth"
            aria-label="Settings"
            data-ocid="admin_dashboard.settings_button"
          >
            <Settings className="h-4 w-4 text-foreground" />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-2 pl-3 border-l border-border">
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-medium text-foreground">
                {user?.name || "Admin"}
              </p>
              <p className="text-[10px] text-muted-foreground">Administrator</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 gap-6 p-6">
        {/* Left main area */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Dual-axis chart card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-border rounded-xl p-6 shadow-sm"
          >
            <div className="mb-4">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Monthly Performance & Revenue Flow — June 2026
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Dual-axis visualization: orders vs revenue
              </p>
            </div>
            <ResponsiveContainer width="100%" height={340}>
              <ComposedChart
                data={juneData}
                margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.08)"
                />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: "#666" }}
                  axisLine={{ stroke: "#333" }}
                  tickLine={false}
                  label={{
                    value: "DAYS OF MONTH",
                    position: "insideBottom",
                    offset: -10,
                    fontSize: 11,
                    fill: "#666",
                  }}
                />
                <YAxis
                  yAxisId="left"
                  domain={[0, 600]}
                  tick={{ fontSize: 11, fill: "#4A90E2" }}
                  axisLine={{ stroke: "#4A90E2" }}
                  tickLine={false}
                  label={{
                    value: "TOTAL ORDERS",
                    angle: -90,
                    position: "insideLeft",
                    fontSize: 11,
                    fill: "#4A90E2",
                  }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 200000]}
                  tick={{ fontSize: 11, fill: "#22C55E" }}
                  axisLine={{ stroke: "#22C55E" }}
                  tickLine={false}
                  label={{
                    value: "REVENUE (₹)",
                    angle: 90,
                    position: "insideRight",
                    fontSize: 11,
                    fill: "#22C55E",
                  }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
                />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="orders"
                  stroke="#4A90E2"
                  strokeWidth={2.5}
                  dot={false}
                  animationDuration={800}
                  name="Total Orders"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="revenue"
                  fill="rgba(34,197,94,0.15)"
                  stroke="#22C55E"
                  strokeWidth={2}
                  animationDuration={1000}
                  name="Revenue (₹)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Metric cards */}
          <div
            className="grid grid-cols-5 gap-4"
            data-ocid="admin_dashboard.metrics_section"
          >
            {metrics.map((m, i) => (
              <MetricCard key={m.label} {...m} index={i} />
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-72 flex flex-col gap-6">
          {/* Category bar chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-5 shadow-sm"
          >
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">
              Orders by Top Product Categories
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={categoryData}
                margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "#888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="orders" radius={[4, 4, 0, 0]}>
                  {categoryData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Revenue source bar chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-card border border-border rounded-xl p-5 shadow-sm"
          >
            <h3 className="font-display text-sm font-semibold text-foreground mb-4">
              Revenue Source Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={revenueSourceData}
                margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "#888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  itemStyle={{ color: "#fff" }}
                  formatter={(value: number) => [
                    `₹${value.toLocaleString("en-IN")}`,
                    "Revenue",
                  ]}
                />
                <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                  {revenueSourceData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="px-6 py-3 border-t border-border/40 bg-card text-xs text-muted-foreground text-center">
        Generated: June 30, 2026 23:59 IST
      </footer>
    </div>
  );
}
