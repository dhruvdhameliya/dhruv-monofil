import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Order } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { format } from "date-fns";
import {
  ArrowRight,
  CheckCircle,
  Download,
  Package,
  ShoppingBag,
  Truck,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const getKind = (v: unknown): string =>
  (v as { __kind__?: string })?.__kind__ ?? String(v);

const STATUS_TABS: Array<{ value: string; label: string }> = [
  { value: "all", label: "All" },
  { value: "Pending", label: "Pending" },
  { value: "Confirmed", label: "Confirmed" },
  { value: "Shipped", label: "Shipped" },
  { value: "Delivered", label: "Delivered" },
  { value: "Cancelled", label: "Cancelled" },
  { value: "CanceledByCustomer", label: "Customer Cancelled" },
];

const STATUS_CONFIG: Record<
  string,
  { label: string; className: string; icon: React.ElementType }
> = {
  Pending: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    icon: Package,
  },
  Confirmed: {
    label: "Confirmed",
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    icon: CheckCircle,
  },
  Shipped: {
    label: "Shipped",
    className: "bg-violet-500/10 text-violet-600 border-violet-500/20",
    icon: Truck,
  },
  Delivered: {
    label: "Delivered",
    className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    icon: CheckCircle,
  },
  Cancelled: {
    label: "Cancelled",
    className: "bg-destructive/10 text-destructive border-destructive/20",
    icon: XCircle,
  },
  CanceledByCustomer: {
    label: "Cancelled by Customer",
    className: "bg-destructive/10 text-destructive border-destructive/20",
    icon: XCircle,
  },
};

export default function AdminOrdersPage() {
  const [activeTab, setActiveTab] = useState("all");
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["admin", "all-orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
    refetchOnMount: "always",
    staleTime: 0,
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      statusKind,
    }: { id: bigint; statusKind: string }) => {
      if (!actor) throw new Error("No actor");
      const statusVal = { __kind__: statusKind } as never;
      const r = await actor.updateOrderStatus(id, statusVal, null);
      if (getKind(r) === "err") throw new Error((r as { err: string }).err);
    },
    onSuccess: (_, { statusKind }) => {
      toast.success(`Order marked as ${statusKind}`);
      qc.invalidateQueries({ queryKey: ["admin", "all-orders"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const filtered = (orders ?? [])
    .filter((o) =>
      activeTab === "all" ? true : getKind(o.status) === activeTab,
    )
    .sort((a, b) => Number(b.createdAt - a.createdAt));

  const fmtCurrency = (v: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(v);

  const fmtDate = (ts: bigint) =>
    format(new Date(Number(ts / 1_000_000n)), "dd MMM yy");
  const fmtOrderId = (id: bigint) => `#${String(id).padStart(5, "0")}`;

  const pendingCount = (orders ?? []).filter(
    (o) => getKind(o.status) === "Pending",
  ).length;
  const confirmedToday = (orders ?? []).filter((o) => {
    if (getKind(o.status) !== "Confirmed") return false;
    const d = new Date(Number(o.updatedAt / 1_000_000n));
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  const exportCSV = () => {
    const rows = [
      [
        "Order ID",
        "Customer",
        "Date",
        "Products",
        "Total kg",
        "Total ₹",
        "Status",
      ],
      ...(orders ?? []).map((o) => [
        fmtOrderId(o.id),
        o.shippingAddress.name,
        fmtDate(o.createdAt),
        o.items.map((i) => i.productName).join("; "),
        o.totalKg.toFixed(1),
        o.totalPrice.toFixed(2),
        getKind(o.status),
      ]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported");
  };

  return (
    <div className="space-y-6" data-ocid="admin_orders.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Orders
          </h1>
          <div className="flex items-center gap-3 mt-1.5">
            {pendingCount > 0 && (
              <Badge
                variant="outline"
                className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-xs"
              >
                {pendingCount} pending
              </Badge>
            )}
            <Badge
              variant="outline"
              className="bg-blue-500/10 text-blue-600 border-blue-500/20 text-xs"
            >
              {confirmedToday} confirmed today
            </Badge>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 text-xs"
          onClick={exportCSV}
          data-ocid="admin_orders.export_button"
        >
          <Download className="h-3.5 w-3.5" /> Export CSV
        </Button>
      </div>

      {/* Filter tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-card border border-border h-9 gap-0.5">
          {STATUS_TABS.map((t) => (
            <TabsTrigger
              key={t.value}
              value={t.value}
              className="text-xs px-3 h-7 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-ocid={`admin_orders.filter_tab_${t.value}`}
            >
              {t.label}
              {t.value !== "all" && (
                <span className="ml-1.5 font-mono">
                  (
                  {
                    (orders ?? []).filter((o) => getKind(o.status) === t.value)
                      .length
                  }
                  )
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
              <Skeleton key={i} className="h-14 rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-muted-foreground"
            data-ocid="admin_orders.empty_state"
          >
            <ShoppingBag className="h-12 w-12 mb-3 opacity-30" />
            <p className="font-medium">No orders found</p>
            <p className="text-sm mt-1">
              Orders will appear here when customers place them
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {[
                    "Order",
                    "Customer",
                    "Date",
                    "Items",
                    "Total",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((order, i) => {
                  const kindKey = getKind(order.status);
                  const cfg = STATUS_CONFIG[kindKey] ?? STATUS_CONFIG.Pending;
                  const Icon = cfg.icon;
                  const isCanceledByCustomer = kindKey === "CanceledByCustomer";
                  return (
                    <tr
                      key={String(order.id)}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`admin_orders.item.${i + 1}`}
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono font-semibold text-xs text-foreground">
                          {fmtOrderId(order.id)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs font-medium text-foreground">
                          {order.shippingAddress.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-[140px]">
                          {order.shippingAddress.city}
                        </p>
                        {isCanceledByCustomer && (
                          <div className="mt-1.5 space-y-0.5 border-t border-destructive/10 pt-1.5">
                            <p className="text-[10px] text-muted-foreground font-mono">
                              <span className="font-semibold text-foreground/70">
                                Account ID:
                              </span>{" "}
                              {String(order.customerId).slice(0, 20)}…
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              <span className="font-semibold text-foreground/70">
                                Phone:
                              </span>{" "}
                              {order.shippingAddress.phone}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              <span className="font-semibold text-foreground/70">
                                Address:
                              </span>{" "}
                              {order.shippingAddress.line1},{" "}
                              {order.shippingAddress.city},{" "}
                              {order.shippingAddress.state} -{" "}
                              {order.shippingAddress.pincode}
                            </p>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs text-muted-foreground">
                          {fmtDate(order.createdAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-foreground">
                          {order.items.length} item
                          {order.items.length > 1 ? "s" : ""}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {order.totalKg.toFixed(1)} kg
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="font-mono font-semibold text-xs text-foreground">
                          {fmtCurrency(order.totalPrice)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="outline"
                          className={`text-xs font-medium px-2 py-0.5 gap-1 ${cfg.className}`}
                        >
                          <Icon className="h-2.5 w-2.5" />
                          {cfg.label}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {kindKey === "Pending" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs border-blue-500/30 text-blue-600 hover:bg-blue-500/10"
                              onClick={() =>
                                updateMutation.mutate({
                                  id: order.id,
                                  statusKind: "Confirmed",
                                })
                              }
                              disabled={updateMutation.isPending}
                              data-ocid={`admin_orders.confirm_button.${i + 1}`}
                            >
                              Confirm
                            </Button>
                          )}
                          {kindKey === "Confirmed" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs border-violet-500/30 text-violet-600 hover:bg-violet-500/10"
                              onClick={() =>
                                updateMutation.mutate({
                                  id: order.id,
                                  statusKind: "Shipped",
                                })
                              }
                              disabled={updateMutation.isPending}
                              data-ocid={`admin_orders.ship_button.${i + 1}`}
                            >
                              <Truck className="h-3 w-3 mr-1" />
                              Ship
                            </Button>
                          )}
                          {kindKey === "Shipped" && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10"
                              onClick={() =>
                                updateMutation.mutate({
                                  id: order.id,
                                  statusKind: "Delivered",
                                })
                              }
                              disabled={updateMutation.isPending}
                              data-ocid={`admin_orders.deliver_button.${i + 1}`}
                            >
                              Delivered
                            </Button>
                          )}
                          <Link
                            to="/admin/orders/$orderId"
                            params={{ orderId: String(order.id) }}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs gap-1 text-primary"
                            >
                              View <ArrowRight className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-7 text-xs gap-1"
                            onClick={() =>
                              window.open(
                                `/admin/orders/${String(order.id)}/packing-slip`,
                                "_blank",
                              )
                            }
                            data-ocid={`admin_orders.packing_slip_button.${i + 1}`}
                          >
                            Packing Slip
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
