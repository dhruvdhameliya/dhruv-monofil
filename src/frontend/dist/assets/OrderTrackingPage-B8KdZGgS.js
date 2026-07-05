import { g as createLucideIcon, k as useParams, d as useAuthStore, J as useInternetIdentity, x as useActor, Q as useQueryClient, r as reactExports, K as useQuery, N as useMutation, j as jsxRuntimeExports, Y as Shield, L as Link, a as Button, P as Package, m as motion, C as ChevronRight, Z as Bell, y as createActor } from "./index-C-7wVi_8.js";
import { S as Separator } from "./separator-DmtfJ-PH.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { H as House, S as StatusBadge, a as Star } from "./AccountPage-Cfltl1SZ.js";
import { C as ChevronLeft } from "./chevron-left-DOSs2P8h.js";
import { P as Printer } from "./printer-I2x1kxmF.js";
import { T as Truck } from "./truck-CIpVFWiN.js";
import { M as MapPin } from "./map-pin-DGtiLR4c.js";
import { C as CreditCard } from "./credit-card-njKGBYRD.js";
import { C as CircleCheck } from "./circle-check-B7pU_2LF.js";
import { C as Circle } from "./circle-BdHqs1nA.js";
import { Q as QrCode } from "./qr-code-B-YT_g5K.js";
import { C as Clock } from "./clock-B37GVtgD.js";
import "./calendar-QCG26-4B.js";
import "./file-text-BWN63xgI.js";
import "./plus-Rwuyjq1N.js";
import "./trash-2-BKWLOofs.js";
import "./check-Daa3uZlr.js";
import "./save-9IRgHfLu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode);
const getKind = (v) => (v == null ? void 0 : v.__kind__) ?? String(v);
function fmt(ts, opts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString(
    "en-IN",
    opts ?? {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }
  );
}
function paymentLabel(method) {
  const k = getKind(method);
  if (k === "UPI")
    return `UPI (${method.UPI ?? ""})`;
  if (k === "BankTransfer") return "Bank Transfer";
  return "Card / Stripe";
}
const STEPS = ["Pending", "Confirmed", "Shipped", "Delivered"];
function stepIcon(step, state) {
  const cls = state === "done" ? "text-green-400" : state === "active" ? "text-primary" : "text-muted-foreground/30";
  if (state === "done") return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: `h-6 w-6 ${cls}` });
  const icons = {
    Pending: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: `h-6 w-6 ${cls}` }),
    Confirmed: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: `h-6 w-6 ${cls}` }),
    Shipped: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: `h-6 w-6 ${cls}` }),
    Delivered: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-6 w-6 ${cls}` })
  };
  return icons[step] ?? /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: `h-6 w-6 ${cls}` });
}
function getStepIndex(status) {
  const idx = STEPS.indexOf(status);
  return idx === -1 ? 0 : idx;
}
function printInvoice(order) {
  const items = order.items.map(
    (item) => `<tr>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb">${item.productName}</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:right">${item.quantityKg.toFixed(2)} kg</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:right">₹${item.pricePerKg.toFixed(2)}/kg</td>
      <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:right">₹${(item.quantityKg * item.pricePerKg).toFixed(2)}</td>
    </tr>`
  ).join("");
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
        <div style="font-size:14px">${new Date(Number(order.createdAt) / 1e6).toLocaleDateString("en-IN")}</div>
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
function QRDisplay({ data }) {
  const url = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(data)}&size=200x200&bgcolor=1a1611&color=d4a853&format=png`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 p-5 bg-muted/20 border border-border rounded-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-5 w-5 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Order QR Code" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: url,
        alt: "Order QR Code",
        className: "w-48 h-48 rounded-xl border border-border",
        loading: "lazy"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Scan to verify order authenticity" })
  ] });
}
function OrderTrackingPage() {
  const { orderId } = useParams({ strict: false });
  const { user } = useAuthStore();
  const { identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  reactExports.useRef(null);
  const orderIdBigInt = BigInt(orderId || "0");
  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => actor ? actor.getOrder(orderIdBigInt) : null,
    enabled: !!actor && !isFetching && !!(identity || user)
  });
  const { data: notifications } = useQuery({
    queryKey: ["myNotifications"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMyNotifications();
      if (result.__kind__ === "err") return [];
      return result.ok;
    },
    enabled: !!actor && !isFetching && !!(identity || user)
  });
  const markRead = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error();
      await actor.markNotificationRead(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myNotifications"] })
  });
  if (!identity && !user) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-[60vh] flex flex-col items-center justify-center gap-6",
        "data-ocid": "tracking.auth_required",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-10 w-10 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold", children: "Authentication Required" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Please sign in to view order details" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "tracking.goto_home_button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-4 w-4 mr-2" }),
            "Back to Home"
          ] }) })
        ]
      }
    );
  }
  const orderNotifs = (notifications ?? []).filter(
    (n) => n.orderId !== void 0 && n.orderId === orderIdBigInt
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-5xl mx-auto px-4 py-12 space-y-6",
        "data-ocid": "tracking.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-64" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-xl" })
        ]
      }
    );
  }
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-[60vh] flex flex-col items-center justify-center gap-4",
        "data-ocid": "tracking.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-12 w-12 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Order Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
            "We couldn't find order #",
            orderId
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", "data-ocid": "tracking.back_to_orders_button", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4 mr-1" }),
            " Back to Orders"
          ] }) })
        ]
      }
    );
  }
  const statusKind = getKind(order.status);
  const stepIdx = getStepIndex(statusKind);
  const isCancelled = statusKind === "Cancelled";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "tracking.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-1 text-xs text-muted-foreground mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/account",
                className: "hover:text-foreground transition-colors",
                "data-ocid": "tracking.account_breadcrumb",
                children: "Account"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/account/orders",
                className: "hover:text-foreground transition-colors",
                "data-ocid": "tracking.orders_breadcrumb",
                children: "Orders"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-mono", children: [
              "DM-",
              order.id.toString().padStart(4, "0")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground", children: [
                "Order",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-primary", children: [
                  "#DM-",
                  order.id.toString().padStart(4, "0")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
                "Placed on ",
                fmt(order.createdAt)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: getKind(order.status) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: () => printInvoice(order),
                  "data-ocid": "tracking.print_invoice_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4 mr-1" }),
                    " Invoice"
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8 space-y-6", children: [
      !isCancelled && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.05 },
          className: "bg-card border border-border rounded-2xl p-6",
          "data-ocid": "tracking.timeline_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-foreground mb-6 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-4 w-4 text-primary" }),
              " Order Timeline"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-5 left-5 right-5 h-0.5 bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-5 left-5 h-0.5 bg-primary transition-all duration-700",
                  style: {
                    width: `${stepIdx === 0 ? 0 : stepIdx / (STEPS.length - 1) * 100}%`
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex justify-between", children: STEPS.map((step, i) => {
                const state = i < stepIdx ? "done" : i === stepIdx ? "active" : "pending";
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center gap-2 flex-1",
                    "data-ocid": `tracking.step.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-10 h-10 rounded-full border-2 flex items-center justify-center bg-card z-10 transition-smooth ${state === "done" ? "border-green-400" : state === "active" ? "border-primary" : "border-border"}`,
                          children: stepIcon(step, state)
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-xs font-medium text-center ${state === "done" ? "text-green-400" : state === "active" ? "text-primary" : "text-muted-foreground/40"}`,
                          children: step
                        }
                      )
                    ]
                  },
                  step
                );
              }) })
            ] }),
            order.trackingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-5 w-5 text-primary flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider font-medium", children: "Tracking ID" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-mono font-bold text-primary text-lg mt-0.5",
                    "data-ocid": "tracking.tracking_id",
                    children: order.trackingId
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      isCancelled && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "p-5 bg-destructive/10 border border-destructive/30 rounded-2xl flex items-center gap-3",
          "data-ocid": "tracking.cancelled_banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-destructive/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5 text-destructive" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-destructive", children: "Order Cancelled" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This order has been cancelled. Please contact support if you need help." })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1 },
              className: "bg-card border border-border rounded-2xl overflow-hidden",
              "data-ocid": "tracking.items_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Order Items" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Product" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Qty (kg)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Rate/kg" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Total" })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border/50 hover:bg-muted/20 transition-colors",
                      "data-ocid": `tracking.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-sm text-foreground", children: item.productName }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-3.5 text-right", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm text-foreground", children: item.quantityKg.toFixed(2) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "kg" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm text-foreground", children: [
                          "₹",
                          item.pricePerKg.toFixed(2)
                        ] }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-semibold text-foreground", children: [
                          "₹",
                          (item.quantityKg * item.pricePerKg).toFixed(2)
                        ] }) })
                      ]
                    },
                    i
                  )) })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 bg-muted/20 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "Subtotal (",
                      order.totalKg.toFixed(2),
                      " kg)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-foreground", children: [
                      "₹",
                      (order.totalPrice + order.discountAmount).toFixed(2)
                    ] })
                  ] }),
                  order.discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-green-400 flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5" }),
                      order.referralCode ? `Referral (${order.referralCode})` : "Discount"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-green-400", children: [
                      "-₹",
                      order.discountAmount.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: "Total Payable" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-primary", children: [
                      "₹",
                      order.totalPrice.toFixed(2)
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          orderNotifs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.2 },
              className: "bg-card border border-border rounded-2xl overflow-hidden",
              "data-ocid": "tracking.notifications_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Order Updates" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
                    orderNotifs.length,
                    " update",
                    orderNotifs.length !== 1 ? "s" : ""
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-3", children: orderNotifs.map((notif, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    role: "button",
                    tabIndex: 0,
                    onKeyDown: (e) => e.key === "Enter" && !notif.isRead && markRead.mutate(notif.id),
                    className: `flex gap-3 p-3 rounded-xl border transition-smooth cursor-pointer ${!notif.isRead ? "bg-primary/5 border-primary/20" : "bg-muted/10 border-border"}`,
                    onClick: () => !notif.isRead && markRead.mutate(notif.id),
                    "data-ocid": `tracking.notification.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${notif.isRead ? "bg-muted-foreground/30" : "bg-primary"}`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground", children: notif.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: notif.message }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-1", children: fmt(notif.createdAt, {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit"
                        }) })
                      ] })
                    ]
                  },
                  notif.id.toString()
                )) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.12 },
              className: "bg-card border border-border rounded-2xl overflow-hidden",
              "data-ocid": "tracking.address_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Delivery Address" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: order.shippingAddress.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: order.shippingAddress.line1 }),
                  order.shippingAddress.line2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.shippingAddress.line2 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    order.shippingAddress.city,
                    ", ",
                    order.shippingAddress.state
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.shippingAddress.pincode }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: order.shippingAddress.phone })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.14 },
              className: "bg-card border border-border rounded-2xl overflow-hidden",
              "data-ocid": "tracking.payment_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-sm", children: "Payment" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-medium", children: paymentLabel(order.paymentMethod) }),
                  order.referralCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                      "Referral:",
                      " "
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary font-semibold", children: order.referralCode })
                  ] })
                ] })
              ]
            }
          ),
          order.qrCodeData && /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.section,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.16 },
              "data-ocid": "tracking.qr_section",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(QRDisplay, { data: order.qrCodeData })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.18 },
              className: "space-y-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "w-full",
                    onClick: () => printInvoice(order),
                    "data-ocid": "tracking.download_invoice_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4 mr-2" }),
                      " Download Invoice"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full",
                    "data-ocid": "tracking.back_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4 mr-1" }),
                      " Back to Orders"
                    ]
                  }
                ) })
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  OrderTrackingPage as default
};
