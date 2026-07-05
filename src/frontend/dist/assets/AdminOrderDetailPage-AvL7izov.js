import { k as useParams, x as useActor, Q as useQueryClient, r as reactExports, K as useQuery, N as useMutation, j as jsxRuntimeExports, P as Package, L as Link, a as Button, B as Badge, q as Label, ah as OrderStatus, I as Input, O as LoaderCircle, f as ue, y as createActor } from "./index-C-7wVi_8.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-xZJAhW-a.js";
import { S as Separator } from "./separator-DmtfJ-PH.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { J as JsBarcode } from "./JsBarcode-CaoG5bnK.js";
import { A as ArrowLeft } from "./arrow-left-DF34TRNN.js";
import { P as Printer } from "./printer-I2x1kxmF.js";
import { C as CircleCheckBig } from "./circle-check-big-DtHcVNOH.js";
import { M as MapPin } from "./map-pin-DGtiLR4c.js";
import { C as CreditCard } from "./credit-card-njKGBYRD.js";
import { T as Truck } from "./truck-CIpVFWiN.js";
import { Q as QrCode } from "./qr-code-B-YT_g5K.js";
import { f as format } from "./format-BztHtY6s.js";
import "./index-rWlPRj6d.js";
import "./index-CdeLMxU0.js";
import "./check-Daa3uZlr.js";
import "./chevron-up-CqG2Slpd.js";
const STATUS_OPTS = [
  { value: OrderStatus.Pending, label: "Pending" },
  { value: OrderStatus.Confirmed, label: "Confirmed" },
  { value: OrderStatus.Shipped, label: "Shipped" },
  { value: OrderStatus.Delivered, label: "Delivered" },
  { value: OrderStatus.Cancelled, label: "Cancelled" }
];
const STATUS_CLASS = {
  [OrderStatus.Pending]: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  [OrderStatus.Confirmed]: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  [OrderStatus.Shipped]: "bg-violet-500/10 text-violet-600 border-violet-500/20",
  [OrderStatus.Delivered]: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  [OrderStatus.Cancelled]: "bg-destructive/10 text-destructive border-destructive/20",
  [OrderStatus.CanceledByCustomer]: "bg-orange-500/10 text-orange-600 border-orange-500/20"
};
function AdminOrderDetailPage() {
  const { orderId } = useParams({ strict: false });
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const [newStatus, setNewStatus] = reactExports.useState("");
  const [trackingInput, setTrackingInput] = reactExports.useState("");
  const barcodeRef = reactExports.useRef(null);
  const { data: order, isLoading } = useQuery({
    queryKey: ["admin", "order", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !isFetching && !!orderId
  });
  const trackingValue = trackingInput || (order == null ? void 0 : order.trackingId) || "";
  reactExports.useEffect(() => {
    if (!barcodeRef.current || !trackingValue) return;
    try {
      JsBarcode(barcodeRef.current, trackingValue, {
        format: "CODE128",
        width: 2,
        height: 60,
        displayValue: true,
        fontSize: 12,
        margin: 8
      });
    } catch {
    }
  }, [trackingValue]);
  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !order) throw new Error("No actor");
      const statusKind = order.status.__kind__ ?? String(order.status);
      const status = newStatus || statusKind;
      const tracking = trackingInput || order.trackingId || null;
      const r = await actor.updateOrderStatus(order.id, status, tracking);
      if (r.__kind__ === "err") throw new Error(r.err);
    },
    onSuccess: () => {
      ue.success("Order updated successfully");
      qc.invalidateQueries({ queryKey: ["admin", "order", orderId] });
      qc.invalidateQueries({ queryKey: ["admin", "all-orders"] });
    },
    onError: (e) => ue.error(e.message)
  });
  const fmtCurrency = (v) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(v);
  const fmtDate = (ts) => format(new Date(Number(ts / 1000000n)), "dd MMM yyyy, hh:mm a");
  const fmtOrderId = (id) => `#${String(id).padStart(5, "0")}`;
  const paymentLabel = (pm) => {
    if (pm.__kind__ === "UPI") return `UPI: ${pm.UPI}`;
    if (pm.__kind__ === "BankTransfer") return "Bank Transfer";
    return "Card";
  };
  const printInvoice = () => window.print();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 max-w-4xl", children: Array.from({ length: 8 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, i)
    )) });
  }
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-24 text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-12 w-12 mb-3 opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Order not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/orders", className: "mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-3.5 w-3.5" }),
        " Back to Orders"
      ] }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-4xl", "data-ocid": "admin_order_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "gap-2 text-muted-foreground",
            "data-ocid": "admin_order_detail.back_link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
              " Orders"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { orientation: "vertical", className: "h-5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: fmtOrderId(order.id) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: `text-xs font-medium ${STATUS_CLASS[order.status.__kind__ ?? order.status]}`,
            children: order.status.__kind__ ?? String(order.status)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "gap-2 text-xs",
          onClick: printInvoice,
          "data-ocid": "admin_order_detail.print_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3.5 w-3.5" }),
            " Print Invoice"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          className: "gap-2 text-xs",
          onClick: () => window.open(`/admin/orders/${orderId}/packing-slip`, "_blank"),
          "data-ocid": "admin_order_detail.packing_slip_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-3.5 w-3.5" }),
            " Packing Slip"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card border border-border rounded-xl p-5",
            "data-ocid": "admin_order_detail.status_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-4", children: "Update Order Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: newStatus || (order.status.__kind__ ?? String(order.status)),
                      onValueChange: setNewStatus,
                      "data-ocid": "admin_order_detail.status_select",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "h-9",
                            "data-ocid": "admin_order_detail.status_select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STATUS_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: o.value, children: o.label }, o.value)) })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Tracking ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: trackingInput || order.trackingId || "",
                      onChange: (e) => setTrackingInput(e.target.value),
                      placeholder: "Enter tracking ID",
                      className: "h-9 font-mono text-xs",
                      "data-ocid": "admin_order_detail.tracking_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    className: "h-9 gap-2 text-xs font-semibold",
                    onClick: () => updateMutation.mutate(),
                    disabled: updateMutation.isPending,
                    "data-ocid": "admin_order_detail.update_button",
                    children: [
                      updateMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3.5 w-3.5" }),
                      "Update"
                    ]
                  }
                ) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-3.5 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider", children: "Order Items" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: ["Product", "Qty (kg)", "Price/kg", "Total"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground",
                children: h
              },
              h
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: order.items.map((item, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable positional index
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { "data-ocid": `admin_order_detail.item.${i + 1}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-xs", children: item.productName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "ID: ",
                    String(item.productId)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-xs font-semibold", children: [
                  item.quantityKg.toFixed(2),
                  " kg"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: fmtCurrency(item.pricePerKg) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs font-bold text-foreground", children: fmtCurrency(item.pricePerKg * item.quantityKg) })
              ] }, i)
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tfoot", { className: "border-t-2 border-border bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 3,
                    className: "px-4 py-3 text-xs font-semibold text-right text-muted-foreground uppercase tracking-wider",
                    children: "Subtotal"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-foreground text-sm", children: fmtCurrency(order.totalPrice + order.discountAmount) })
              ] }),
              order.discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "td",
                  {
                    colSpan: 3,
                    className: "px-4 py-2 text-xs text-right text-emerald-600 font-medium",
                    children: [
                      "Referral Discount",
                      " ",
                      order.referralCode && `(${order.referralCode})`
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2 font-mono text-emerald-600 text-xs font-semibold", children: [
                  "-",
                  fmtCurrency(order.discountAmount)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 3,
                    className: "px-4 py-3 text-xs font-bold text-right text-foreground uppercase tracking-wider",
                    children: "Total"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono font-bold text-foreground text-base text-primary", children: fmtCurrency(order.totalPrice) })
              ] })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5 print:block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider", children: "Invoice Preview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "gap-2 text-xs",
                onClick: printInvoice,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3.5 w-3.5" }),
                  " Print"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-lg p-6 bg-background text-xs space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: "DHRUV MONOFIL" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "By Brahmani Creation" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "dhruvmonofil@gmail.com" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "INVOICE" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-muted-foreground", children: fmtOrderId(order.id) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: fmtDate(order.createdAt) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "Bill To:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.line1 }),
                order.shippingAddress.line2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.line2 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                  order.shippingAddress.city,
                  ", ",
                  order.shippingAddress.state,
                  " ",
                  "- ",
                  order.shippingAddress.pincode
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.phone })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "Payment:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: paymentLabel(order.paymentMethod) }),
                order.trackingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 font-mono text-foreground", children: [
                  "Tracking: ",
                  order.trackingId
                ] })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
            " Delivery Address"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: order.shippingAddress.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.line1 }),
            order.shippingAddress.line2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.line2 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
              order.shippingAddress.city,
              ", ",
              order.shippingAddress.state
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
              "PIN: ",
              order.shippingAddress.pincode
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mt-1", children: order.shippingAddress.phone })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-3.5 w-3.5" }),
            " Payment"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: paymentLabel(order.paymentMethod) }),
          order.referralCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 p-2 rounded bg-emerald-500/5 border border-emerald-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-emerald-600 font-mono", children: [
              "Code: ",
              order.referralCode
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-emerald-600", children: [
              "Saved: ",
              fmtCurrency(order.discountAmount)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-3.5 w-3.5" }),
            " Order Timeline"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
            OrderStatus.Pending,
            OrderStatus.Confirmed,
            OrderStatus.Shipped,
            OrderStatus.Delivered
          ].map((s) => {
            const statusOrder = [
              OrderStatus.Pending,
              OrderStatus.Confirmed,
              OrderStatus.Shipped,
              OrderStatus.Delivered
            ];
            const currentKind = order.status.__kind__ ?? String(order.status);
            const currentIndex = statusOrder.indexOf(currentKind);
            const stepIndex = statusOrder.indexOf(s);
            const isDone = stepIndex <= currentIndex;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-2.5 text-xs ${isDone ? "text-foreground" : "text-muted-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${isDone ? "bg-primary" : "bg-muted border border-border"}`,
                      children: isDone && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3 w-3 text-primary-foreground" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: isDone ? "font-medium" : "", children: s }),
                  s === (order.status.__kind__ ?? String(order.status)) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[9px] px-1 ml-auto bg-primary/10 text-primary border-primary/20",
                      children: "Current"
                    }
                  )
                ]
              },
              s
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3", children: "Customer Identity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground", children: "Account ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground break-all mt-0.5", children: String(order.customerId) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground", children: "Phone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground mt-0.5", children: order.shippingAddress.phone })
            ] })
          ] })
        ] }),
        trackingValue && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card border border-border rounded-xl p-5 text-center",
            "data-ocid": "admin_order_detail.barcode_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3", children: "Order Barcode" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background rounded-lg p-3 inline-block border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: barcodeRef, className: "max-w-full" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 font-mono", children: trackingValue })
            ]
          }
        ),
        order.qrCodeData && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "bg-card border border-border rounded-xl p-5 text-center",
            "data-ocid": "admin_order_detail.qr_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center justify-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-3.5 w-3.5" }),
                " Order QR Code"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted rounded-lg p-4 inline-block", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: order.qrCodeData,
                  alt: "Order QR",
                  className: "w-24 h-24"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
                "Order ID: ",
                fmtOrderId(order.id)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "mt-2 w-full gap-2 text-xs",
                  onClick: printInvoice,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3 w-3" }),
                    " Print Barcode"
                  ]
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  AdminOrderDetailPage as default
};
