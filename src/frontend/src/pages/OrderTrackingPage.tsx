import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuthStore } from "@/store/authStore";
import type { Notification, Order } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import {
  Bell,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  CreditCard,
  Hash,
  Home,
  MapPin,
  Package,
  Printer,
  QrCode,
  Shield,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { StatusBadge } from "./AccountPage";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getKind = (v: unknown): string =>
  (v as { __kind__?: string })?.__kind__ ?? String(v);

function fmt(ts: bigint, opts?: Intl.DateTimeFormatOptions) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString(
    "en-IN",
    opts ?? {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  );
}

function paymentLabel(method: Order["paymentMethod"]) {
  const k = getKind(method);
  if (k === "UPI")
    return `UPI (${(method as unknown as { UPI?: string }).UPI ?? ""})`;
  if (k === "BankTransfer") return "Bank Transfer";
  return "Card / Stripe";
}

// ─── Tracking Steps ───────────────────────────────────────────────────────────
const STEPS = ["Pending", "Confirmed", "Shipped", "Delivered"] as const;
type Step = (typeof STEPS)[number];

function stepIcon(step: Step, state: "done" | "active" | "pending") {
  const cls =
    state === "done"
      ? "text-green-400"
      : state === "active"
        ? "text-primary"
        : "text-muted-foreground/30";
  if (state === "done") return <CheckCircle2 className={`h-6 w-6 ${cls}`} />;
  const icons: Record<Step, React.ReactNode> = {
    Pending: <Clock className={`h-6 w-6 ${cls}`} />,
    Confirmed: <CheckCircle2 className={`h-6 w-6 ${cls}`} />,
    Shipped: <Truck className={`h-6 w-6 ${cls}`} />,
    Delivered: <Star className={`h-6 w-6 ${cls}`} />,
  };
  return icons[step] ?? <Circle className={`h-6 w-6 ${cls}`} />;
}

function getStepIndex(status: string): number {
  const idx = STEPS.indexOf(status as Step);
  return idx === -1 ? 0 : idx;
}

// ─── Printable Invoice ────────────────────────────────────────────────────────
function printInvoice(order: Order) {
  const items = order.items
    .map(
      (item) =>
        `<tr>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb">${item.productName}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:right">${item.quantityKg.toFixed(2)} kg</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:right">₹${item.pricePerKg.toFixed(2)}/kg</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:right">₹${(item.quantityKg * item.pricePerKg).toFixed(2)}</td>
    </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html><head><title>Invoice #DM-${order.id.toString().padStart(4, "0")}</title>
<style>
  body{font-family:"DM Sans",sans-serif;margin:0;padding:40px;background:#fff;color:#111;}
  .header{background:#1a1611;color:#fff;padding:32px;border-radius:12px;margin-bottom:32px;}
  .header h1{font-size:28px;font-weight:800;margin:0 0 4px;letter-spacing:-0.5px;}
  .header p{color:#d4a853;margin:0;font-size:13px;letter-spacing:1px;text-transform:uppercase;}
  .meta{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:32px;}
  .meta-box{background:#f9f9f9;border:1px solid #e5e7eb;border-radius:8px;padding:20px;}
  .meta-box h3{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:#6b7280;margin:0 0 8px;}
  table{width:100%;border-collapse:collapse;margin-bottom:24px;}
  th{background:#f3f4f6;padding:10px 12px;text-align:left;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;}
  th:last-child,td:last-child{text-align:right;}
  .total-row{background:#f9f9f9;font-weight:700;font-size:16px;}
  .total-row td{padding:12px;border-top:2px solid #111;}
  .footer{text-align:center;color:#9ca3af;font-size:12px;margin-top:40px;padding-top:24px;border-top:1px solid #e5e7eb;}
  .badge{display:inline-block;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:600;background:#fef3c7;color:#92400e;}
</style></head>
<body>
  <div class="header">
    <h1>DHRUV MONOFIL</h1>
    <p>by Brahmani Creation · Tax Invoice</p>
    <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:flex-end">
      <div>
        <div style="font-size:13px;opacity:0.7">Invoice #</div>
        <div style="font-size:22px;font-weight:700;font-family:monospace">DM-${order.id.toString().padStart(4, "0")}</div>
      </div>
      <div style="text-align:right">
        <div style="font-size:13px;opacity:0.7">Date</div>
        <div style="font-size:14px">${new Date(Number(order.createdAt) / 1_000_000).toLocaleDateString("en-IN")}</div>
        <span class="badge" style="margin-top:6px">${getKind(order.status)}</span>
      </div>
    </div>
  </div>
  <div class="meta">
    <div class="meta-box">
      <h3>Ship To</h3>
      <strong>${order.shippingAddress.name}</strong><br/>
      ${order.shippingAddress.line1}${order.shippingAddress.line2 ? `, ${order.shippingAddress.line2}` : ""}<br/>
      ${order.shippingAddress.city}, ${order.shippingAddress.state} – ${order.shippingAddress.pincode}<br/>
      ${order.shippingAddress.phone}
    </div>
    <div class="meta-box">
      <h3>Payment</h3>
      <strong>${paymentLabel(order.paymentMethod)}</strong>
      ${order.trackingId ? `<br/><br/><span style="font-size:11px;color:#6b7280">Tracking ID</span><br/><span style="font-family:monospace;font-weight:600">${order.trackingId}</span>` : ""}
      ${order.referralCode ? `<br/><br/><span style="font-size:11px;color:#6b7280">Referral Code</span><br/><span style="font-family:monospace">${order.referralCode}</span>` : ""}
    </div>
  </div>
  <table>
    <thead><tr><th>Product</th><th style="text-align:right">Qty (kg)</th><th style="text-align:right">Rate/kg</th><th style="text-align:right">Amount</th></tr></thead>
    <tbody>${items}</tbody>
    ${order.discountAmount > 0 ? `<tr><td colspan="3" style="padding:8px 12px;text-align:right;color:#16a34a">Discount Applied</td><td style="padding:8px 12px;text-align:right;color:#16a34a">-₹${order.discountAmount.toFixed(2)}</td></tr>` : ""}
    <tr class="total-row"><td colspan="3" style="padding:12px;text-align:right">Total (${order.totalKg.toFixed(2)} kg)</td><td style="padding:12px">₹${order.totalPrice.toFixed(2)}</td></tr>
  </table>
  <div class="footer">Thank you for your business · DHRUV MONOFIL BY BRAHMANI CREATION · support: dhruvmonofil@gmail.com</div>
</body></html>`;

  const win = window.open("", "_blank");
  if (win) {
    win.document.write(html);
    win.document.close();
    win.print();
  }
}

// ─── Simple QR Display (from qrCodeData string) ───────────────────────────────
function QRDisplay({ data }: { data: string }) {
  // Use a public QR API to render the QR code from data
  const url = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(data)}&size=200x200&bgcolor=1a1611&color=d4a853&format=png`;
  return (
    <div className="flex flex-col items-center gap-3 p-5 bg-muted/20 border border-border rounded-xl">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
        <QrCode className="h-5 w-5 text-primary" />
      </div>
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        Order QR Code
      </p>
      <img
        src={url}
        alt="Order QR Code"
        className="w-48 h-48 rounded-xl border border-border"
        loading="lazy"
      />
      <p className="text-xs text-muted-foreground text-center">
        Scan to verify order authenticity
      </p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function OrderTrackingPage() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };
  const { user } = useAuthStore();
  const { identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const _printRef = useRef<HTMLDivElement>(null);

  const orderIdBigInt = BigInt(orderId || "0");

  const { data: order, isLoading } = useQuery<Order | null>({
    queryKey: ["order", orderId],
    queryFn: async () => (actor ? actor.getOrder(orderIdBigInt) : null),
    enabled: !!actor && !isFetching && !!(identity || user),
  });

  const { data: notifications } = useQuery<Notification[]>({
    queryKey: ["myNotifications"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMyNotifications();
      if (result.__kind__ === "err") return [];
      return result.ok;
    },
    enabled: !!actor && !isFetching && !!(identity || user),
  });

  const markRead = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error();
      await actor.markNotificationRead(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myNotifications"] }),
  });

  // Auth guard — placed AFTER all hooks
  if (!identity && !user) {
    return (
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center gap-6"
        data-ocid="tracking.auth_required"
      >
        <Shield className="h-10 w-10 text-primary" />
        <div className="text-center">
          <h2 className="font-display text-xl font-bold">
            Authentication Required
          </h2>
          <p className="text-muted-foreground">
            Please sign in to view order details
          </p>
        </div>
        <Link to="/">
          <Button data-ocid="tracking.goto_home_button">
            <Home className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    );
  }

  const orderNotifs = (notifications ?? []).filter(
    (n) => n.orderId !== undefined && n.orderId === orderIdBigInt,
  );

  if (isLoading) {
    return (
      <div
        className="max-w-5xl mx-auto px-4 py-12 space-y-6"
        data-ocid="tracking.loading_state"
      >
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <div
        className="min-h-[60vh] flex flex-col items-center justify-center gap-4"
        data-ocid="tracking.error_state"
      >
        <Package className="h-12 w-12 text-muted-foreground/40" />
        <h2 className="font-display text-xl font-bold text-foreground">
          Order Not Found
        </h2>
        <p className="text-muted-foreground">
          We couldn't find order #{orderId}
        </p>
        <Link to="/account/orders">
          <Button variant="outline" data-ocid="tracking.back_to_orders_button">
            <ChevronLeft className="h-4 w-4 mr-1" /> Back to Orders
          </Button>
        </Link>
      </div>
    );
  }

  const statusKind = getKind(order.status);
  const stepIdx = getStepIndex(statusKind);
  const isCancelled = statusKind === "Cancelled";

  return (
    <div className="min-h-screen bg-background" data-ocid="tracking.page">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
              <Link
                to="/account"
                className="hover:text-foreground transition-colors"
                data-ocid="tracking.account_breadcrumb"
              >
                Account
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link
                to="/account/orders"
                className="hover:text-foreground transition-colors"
                data-ocid="tracking.orders_breadcrumb"
              >
                Orders
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-mono">
                DM-{order.id.toString().padStart(4, "0")}
              </span>
            </nav>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  Order{" "}
                  <span className="font-mono text-primary">
                    #DM-{order.id.toString().padStart(4, "0")}
                  </span>
                </h1>
                <p className="text-muted-foreground text-sm mt-1">
                  Placed on {fmt(order.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={getKind(order.status)} />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => printInvoice(order)}
                  data-ocid="tracking.print_invoice_button"
                >
                  <Printer className="h-4 w-4 mr-1" /> Invoice
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {/* Tracking Timeline */}
        {!isCancelled && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-card border border-border rounded-2xl p-6"
            data-ocid="tracking.timeline_section"
          >
            <h2 className="font-display font-semibold text-foreground mb-6 flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" /> Order Timeline
            </h2>
            <div className="relative">
              {/* Progress bar */}
              <div className="absolute top-5 left-5 right-5 h-0.5 bg-border" />
              <div
                className="absolute top-5 left-5 h-0.5 bg-primary transition-all duration-700"
                style={{
                  width: `${stepIdx === 0 ? 0 : (stepIdx / (STEPS.length - 1)) * 100}%`,
                }}
              />
              <div className="relative flex justify-between">
                {STEPS.map((step, i) => {
                  const state: "done" | "active" | "pending" =
                    i < stepIdx ? "done" : i === stepIdx ? "active" : "pending";
                  return (
                    <div
                      key={step}
                      className="flex flex-col items-center gap-2 flex-1"
                      data-ocid={`tracking.step.${i + 1}`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full border-2 flex items-center justify-center bg-card z-10 transition-smooth ${
                          state === "done"
                            ? "border-green-400"
                            : state === "active"
                              ? "border-primary"
                              : "border-border"
                        }`}
                      >
                        {stepIcon(step, state)}
                      </div>
                      <span
                        className={`text-xs font-medium text-center ${
                          state === "done"
                            ? "text-green-400"
                            : state === "active"
                              ? "text-primary"
                              : "text-muted-foreground/40"
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tracking ID */}
            {order.trackingId && (
              <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-center gap-3">
                <Hash className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                    Tracking ID
                  </p>
                  <p
                    className="font-mono font-bold text-primary text-lg mt-0.5"
                    data-ocid="tracking.tracking_id"
                  >
                    {order.trackingId}
                  </p>
                </div>
              </div>
            )}
          </motion.section>
        )}

        {/* Cancelled Banner */}
        {isCancelled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-5 bg-destructive/10 border border-destructive/30 rounded-2xl flex items-center gap-3"
            data-ocid="tracking.cancelled_banner"
          >
            <div className="w-10 h-10 rounded-xl bg-destructive/20 flex items-center justify-center">
              <Package className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="font-semibold text-destructive">Order Cancelled</p>
              <p className="text-sm text-muted-foreground">
                This order has been cancelled. Please contact support if you
                need help.
              </p>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Order Items + Totals */}
          <div className="lg:col-span-2 space-y-5">
            {/* Items Table */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
              data-ocid="tracking.items_section"
            >
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" />
                <h2 className="font-display font-semibold text-foreground">
                  Order Items
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Product
                      </th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Qty (kg)
                      </th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Rate/kg
                      </th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, i) => (
                      <tr
                        // biome-ignore lint/suspicious/noArrayIndexKey: order items display
                        key={i}
                        className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                        data-ocid={`tracking.item.${i + 1}`}
                      >
                        <td className="px-5 py-3.5">
                          <span className="font-medium text-sm text-foreground">
                            {item.productName}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="font-mono text-sm text-foreground">
                            {item.quantityKg.toFixed(2)}
                          </span>
                          <span className="text-xs text-muted-foreground ml-1">
                            kg
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="font-mono text-sm text-foreground">
                            ₹{item.pricePerKg.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="font-mono text-sm font-semibold text-foreground">
                            ₹{(item.quantityKg * item.pricePerKg).toFixed(2)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Totals */}
              <div className="p-5 bg-muted/20 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Subtotal ({order.totalKg.toFixed(2)} kg)
                  </span>
                  <span className="font-mono text-foreground">
                    ₹{(order.totalPrice + order.discountAmount).toFixed(2)}
                  </span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400 flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {order.referralCode
                        ? `Referral (${order.referralCode})`
                        : "Discount"}
                    </span>
                    <span className="font-mono text-green-400">
                      -₹{order.discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between">
                  <span className="font-display font-semibold text-foreground">
                    Total Payable
                  </span>
                  <span className="font-display font-bold text-xl text-primary">
                    ₹{order.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.section>

            {/* Order Notifications */}
            {orderNotifs.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card border border-border rounded-2xl overflow-hidden"
                data-ocid="tracking.notifications_section"
              >
                <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                  <Bell className="h-4 w-4 text-primary" />
                  <h2 className="font-display font-semibold text-foreground">
                    Order Updates
                  </h2>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {orderNotifs.length} update
                    {orderNotifs.length !== 1 ? "s" : ""}
                  </span>
                </div>
                <div className="p-5 space-y-3">
                  {orderNotifs.map((notif, i) => (
                    <div
                      key={notif.id.toString()}
                      // biome-ignore lint/a11y/useSemanticElements: notification card with click handler
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) =>
                        e.key === "Enter" &&
                        !notif.isRead &&
                        markRead.mutate(notif.id)
                      }
                      className={`flex gap-3 p-3 rounded-xl border transition-smooth cursor-pointer ${
                        !notif.isRead
                          ? "bg-primary/5 border-primary/20"
                          : "bg-muted/10 border-border"
                      }`}
                      onClick={() => !notif.isRead && markRead.mutate(notif.id)}
                      data-ocid={`tracking.notification.${i + 1}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                          notif.isRead ? "bg-muted-foreground/30" : "bg-primary"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground">
                          {notif.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {notif.message}
                        </p>
                        <p className="text-xs text-muted-foreground/60 mt-1">
                          {fmt(notif.createdAt, {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}
          </div>

          {/* Right: Details + QR */}
          <div className="space-y-5">
            {/* Delivery Address */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
              data-ocid="tracking.address_section"
            >
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <h2 className="font-display font-semibold text-foreground text-sm">
                  Delivery Address
                </h2>
              </div>
              <div className="p-5">
                <p className="font-semibold text-sm text-foreground">
                  {order.shippingAddress.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {order.shippingAddress.line1}
                </p>
                {order.shippingAddress.line2 && (
                  <p className="text-xs text-muted-foreground">
                    {order.shippingAddress.line2}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  {order.shippingAddress.city}, {order.shippingAddress.state}
                </p>
                <p className="text-xs text-muted-foreground">
                  {order.shippingAddress.pincode}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {order.shippingAddress.phone}
                </p>
              </div>
            </motion.section>

            {/* Payment */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
              data-ocid="tracking.payment_section"
            >
              <div className="px-5 py-4 border-b border-border flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-primary" />
                <h2 className="font-display font-semibold text-foreground text-sm">
                  Payment
                </h2>
              </div>
              <div className="p-5">
                <p className="text-sm text-foreground font-medium">
                  {paymentLabel(order.paymentMethod)}
                </p>
                {order.referralCode && (
                  <div className="mt-2 flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs text-muted-foreground">
                      Referral:{" "}
                    </span>
                    <span className="font-mono text-xs text-primary font-semibold">
                      {order.referralCode}
                    </span>
                  </div>
                )}
              </div>
            </motion.section>

            {/* QR Code */}
            {order.qrCodeData && (
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                data-ocid="tracking.qr_section"
              >
                <QRDisplay data={order.qrCodeData} />
              </motion.section>
            )}

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="space-y-2"
            >
              <Button
                className="w-full"
                onClick={() => printInvoice(order)}
                data-ocid="tracking.download_invoice_button"
              >
                <Printer className="h-4 w-4 mr-2" /> Download Invoice
              </Button>
              <Link to="/account/orders" className="block">
                <Button
                  variant="outline"
                  className="w-full"
                  data-ocid="tracking.back_button"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" /> Back to Orders
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
