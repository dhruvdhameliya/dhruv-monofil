import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCancelOrder, useReorderReminder } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import type { Order } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Calendar,
  ChevronRight,
  DollarSign,
  Filter,
  Home,
  Package,
  Shield,
  ShoppingBag,
  Weight,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { StatusBadge } from "./AccountPage";

type FilterStatus =
  | "All"
  | "Pending"
  | "Confirmed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

const STATUS_FILTERS: FilterStatus[] = [
  "All",
  "Pending",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const getKind = (v: unknown): string =>
  (v as { __kind__?: string })?.__kind__ ?? String(v);

function fmt(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function OrdersPage() {
  const _navigate = useNavigate();
  const { user: _user } = useAuthStore();
  const { identity: _identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const [filter, setFilter] = useState<FilterStatus>("All");
  const [reminderDismissed, setReminderDismissed] = useState(false);
  const cancelOrder = useCancelOrder();
  const { data: reorderReminder } = useReorderReminder();

  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["myOrders"],
    queryFn: async () => (actor ? actor.getMyOrders() : []),
    enabled: !!actor && !isFetching,
  });

  const filtered = (orders ?? []).filter(
    (o) => filter === "All" || getKind(o.status) === filter,
  );

  return (
    <div className="min-h-screen bg-background" data-ocid="orders.page">
      {/* Page Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-1">
              <nav className="flex items-center gap-1 text-xs text-muted-foreground">
                <Link
                  to="/account"
                  className="hover:text-foreground transition-colors"
                  data-ocid="orders.account_breadcrumb"
                >
                  Account
                </Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">Orders</span>
              </nav>
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              My Orders
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {isLoading
                ? "Loading..."
                : `${(orders ?? []).length} total order${(orders ?? []).length !== 1 ? "s" : ""}`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* SMART REMINDER banner */}
        {reorderReminder && !reminderDismissed && (
          <div
            className="bg-amber-50 border border-amber-300 rounded-lg p-4 mb-4 flex items-start gap-3"
            data-ocid="orders.smart_reminder_banner"
          >
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-amber-900">
                SMART REMINDER
              </p>
              <p className="text-sm text-amber-800 mt-0.5">
                Based on your order history, you may be running low on{" "}
                <span className="font-semibold">
                  {reorderReminder.productName}
                </span>
                . Would you like to review your standard re-order?
              </p>
              <Button
                type="button"
                size="sm"
                className="mt-2 bg-amber-600 hover:bg-amber-700 text-white"
                data-ocid="orders.review_reorder_button"
                onClick={() => {
                  _navigate({ to: "/products" });
                  toast.success("Cart pre-filled with your last order items");
                }}
              >
                Review Re-Order Cart
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setReminderDismissed(true)}
              className="flex-shrink-0 text-amber-500 hover:text-amber-700 transition-colors"
              aria-label="Dismiss reminder"
              data-ocid="orders.dismiss_reminder_button"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex items-center gap-2 mb-6 overflow-x-auto pb-1"
          data-ocid="orders.filter_tabs"
        >
          <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              data-ocid={`orders.filter.${s.toLowerCase()}`}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth ${
                filter === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {s}
              {s !== "All" && orders && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({orders.filter((o) => getKind(o.status) === s).length})
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Order List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
            data-ocid="orders.empty_state"
          >
            <div className="w-20 h-20 rounded-2xl bg-muted/40 flex items-center justify-center mb-4">
              <Package className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {filter === "All" ? "No orders yet" : `No ${filter} orders`}
            </h3>
            <p className="text-muted-foreground text-sm mt-1 max-w-xs">
              {filter === "All"
                ? "Your order history will appear here once you've made a purchase."
                : `You have no orders with ${filter} status.`}
            </p>
            {filter === "All" && (
              <Link to="/products">
                <Button
                  className="mt-6"
                  data-ocid="orders.start_shopping_button"
                >
                  <ShoppingBag className="h-4 w-4 mr-2" /> Start Shopping
                </Button>
              </Link>
            )}
          </motion.div>
        ) : (
          <div className="space-y-3">
            {filtered.map((order, i) => (
              <motion.div
                key={order.id.toString()}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                data-ocid={`orders.item.${i + 1}`}
              >
                <Link
                  to="/account/orders/$orderId"
                  params={{ orderId: order.id.toString() }}
                >
                  <div className="bg-card border border-border rounded-2xl p-5 hover:border-primary/40 hover:shadow-md transition-smooth cursor-pointer group">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Package className="h-6 w-6 text-primary" />
                      </div>

                      {/* Main info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="font-mono font-bold text-foreground text-base">
                            #DM-{order.id.toString().padStart(4, "0")}
                          </span>
                          <StatusBadge status={getKind(order.status)} />
                        </div>
                        <div className="flex flex-wrap gap-4 mt-2">
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar className="h-3.5 w-3.5" />
                            {fmt(order.createdAt)}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Package className="h-3.5 w-3.5" />
                            {order.items.length} product
                            {order.items.length !== 1 ? "s" : ""}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Weight className="h-3.5 w-3.5" />
                            {order.totalKg.toFixed(2)} kg
                          </span>
                        </div>
                        {/* Items preview */}
                        <div className="mt-2 flex flex-wrap gap-1">
                          {order.items.slice(0, 3).map((item, j) => (
                            <span
                              // biome-ignore lint/suspicious/noArrayIndexKey: display-only preview
                              key={j}
                              className="text-xs bg-muted/40 border border-border rounded-md px-2 py-0.5 text-muted-foreground truncate max-w-[160px]"
                            >
                              {item.productName}
                            </span>
                          ))}
                          {order.items.length > 3 && (
                            <span className="text-xs bg-muted/40 border border-border rounded-md px-2 py-0.5 text-muted-foreground">
                              +{order.items.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Price + CTA */}
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-1 justify-end">
                          <DollarSign className="h-3.5 w-3.5 text-primary" />
                          <span className="font-display font-bold text-lg text-foreground">
                            ₹{order.totalPrice.toFixed(2)}
                          </span>
                        </div>
                        {order.discountAmount > 0 && (
                          <span className="text-xs text-green-400">
                            Saved ₹{order.discountAmount.toFixed(2)}
                          </span>
                        )}
                        <div className="mt-2 flex items-center gap-1 text-xs text-primary group-hover:gap-2 transition-all">
                          View Details <ChevronRight className="h-3 w-3" />
                        </div>
                      </div>
                    </div>

                    {/* Tracking ID if available */}
                    {order.trackingId && (
                      <div className="mt-3 pt-3 border-t border-border flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          Tracking ID:
                        </span>
                        <span className="font-mono text-xs text-primary font-medium">
                          {order.trackingId}
                        </span>
                      </div>
                    )}
                    {/* Cancel Order button inside card content */}
                    {(getKind(order.status) === "Pending" ||
                      getKind(order.status) === "Confirmed") && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <button
                          type="button"
                          className="w-full rounded border border-red-500 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
                          disabled={cancelOrder.isPending}
                          data-ocid={`orders.cancel_button.${i + 1}`}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (
                              window.confirm(
                                "Are you sure you want to cancel this order?",
                              )
                            ) {
                              cancelOrder.mutate(BigInt(order.id));
                            }
                          }}
                        >
                          Cancel Order
                        </button>
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
