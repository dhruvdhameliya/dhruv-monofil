import { g as createLucideIcon, k as useParams, x as useActor, r as reactExports, K as useQuery, j as jsxRuntimeExports, L as Link, a as Button, m as motion, B as Badge, P as Package, y as createActor } from "./index-C-7wVi_8.js";
import { S as Separator } from "./separator-DmtfJ-PH.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { C as CircleCheck } from "./circle-check-B7pU_2LF.js";
import { M as MapPin } from "./map-pin-DGtiLR4c.js";
import { Q as QrCode } from "./qr-code-B-YT_g5K.js";
import { D as Download } from "./download-DwT3iY90.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function PaymentLabel({ method }) {
  if (method.__kind__ === "UPI") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "UPI (",
    method.UPI,
    ")"
  ] });
  if (method.__kind__ === "Stripe") return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "Card Payment (Stripe)" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "Bank Transfer" });
}
function OrderConfirmationPage() {
  const { orderId } = useParams({ strict: false });
  const { actor, isFetching } = useActor(createActor);
  const printRef = reactExports.useRef(null);
  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !isFetching,
    retry: 2
  });
  const handleDownloadInvoice = () => {
    window.print();
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-16 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-20 rounded-full mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-64 mx-auto" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] });
  }
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-16 text-center space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Order not found or still processing. Check your orders page." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", children: "View My Orders" }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @media print {
          body > *:not(#invoice-printable) { display: none !important; }
          #invoice-printable { display: block !important; position: static !important; }
          .no-print { display: none !important; }
        }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8",
        "data-ocid": "order_confirmation.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { scale: 0.8, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: { type: "spring", stiffness: 260, damping: 20 },
              className: "text-center space-y-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-4 border-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheck,
                  {
                    className: "w-10 h-10 text-primary",
                    strokeWidth: 1.5
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.h1,
                  {
                    initial: { y: 10, opacity: 0 },
                    animate: { y: 0, opacity: 1 },
                    transition: { delay: 0.2 },
                    className: "font-display font-bold text-3xl text-foreground",
                    children: "Order Placed Successfully!"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { y: 10, opacity: 0 },
                    animate: { y: 0, opacity: 1 },
                    transition: { delay: 0.3 },
                    className: "text-muted-foreground",
                    children: "Thank you for your order. We'll get it ready for dispatch shortly."
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { y: 16, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.35 },
              className: "bg-card border border-border rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Order ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-primary text-lg mt-0.5", children: [
                    "#",
                    order.id.toString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Tracking ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-semibold text-foreground mt-0.5", children: order.trackingId ?? "Assigned after dispatch" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mt-1", variant: "secondary", children: order.status.toString() })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              id: "invoice-printable",
              ref: printRef,
              initial: { y: 16, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.4 },
              className: "bg-card border border-border rounded-xl overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/10 border-b border-border px-6 py-4 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground", children: "DHRUV MONOFIL" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "BY BRAHMANI CREATION" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Invoice Date" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: formatDate(order.createdAt) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 text-muted-foreground font-medium", children: "Product" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 text-muted-foreground font-medium", children: "Qty (kg)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 text-muted-foreground font-medium", children: "Rate/kg" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 text-muted-foreground font-medium", children: "Amount" })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: order.items.map((item, idx) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: invoice display list
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-foreground font-medium", children: item.productName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-right text-muted-foreground", children: item.quantityKg }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 text-right text-muted-foreground", children: [
                        "₹",
                        item.pricePerKg.toLocaleString("en-IN", {
                          minimumFractionDigits: 2
                        })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 text-right font-semibold text-foreground", children: [
                        "₹",
                        (item.pricePerKg * item.quantityKg).toLocaleString(
                          "en-IN",
                          { minimumFractionDigits: 2 }
                        )
                      ] })
                    ] }, idx)
                  )) })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "Subtotal (",
                      order.totalKg,
                      " kg)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground", children: [
                      "₹",
                      (order.totalPrice + order.discountAmount).toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2 }
                      )
                    ] })
                  ] }),
                  order.discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Discount Applied" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                      "-₹",
                      order.discountAmount.toLocaleString("en-IN", {
                        minimumFractionDigits: 2
                      })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-lg border-t border-border pt-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total Payable" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
                      "₹",
                      order.totalPrice.toLocaleString("en-IN", {
                        minimumFractionDigits: 2
                      })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                      " Delivery Address"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: order.shippingAddress.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                      order.shippingAddress.line1,
                      order.shippingAddress.line2 ? `, ${order.shippingAddress.line2}` : "",
                      ", ",
                      order.shippingAddress.city,
                      ", ",
                      order.shippingAddress.state,
                      " -",
                      " ",
                      order.shippingAddress.pincode
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: order.shippingAddress.phone })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2", children: "Payment" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentLabel, { method: order.paymentMethod }) }),
                    order.referralCode && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-primary mt-1", children: [
                      "Referral: ",
                      order.referralCode
                    ] })
                  ] })
                ] }),
                order.qrCodeData && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-t border-border flex items-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "w-5 h-5 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Order QR Data" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground mt-0.5 break-all", children: order.qrCodeData })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { y: 16, opacity: 0 },
              animate: { y: 0, opacity: 1 },
              transition: { delay: 0.5 },
              className: "flex flex-wrap gap-3 justify-center no-print",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    className: "gap-2",
                    onClick: handleDownloadInvoice,
                    "data-ocid": "order_confirmation.download_invoice_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                      " Download Invoice"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders/$orderId", params: { orderId }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    className: "gap-2",
                    "data-ocid": "order_confirmation.track_order_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }),
                      " Track Your Order"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    className: "gap-2",
                    "data-ocid": "order_confirmation.continue_shopping_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" }),
                      " Continue Shopping"
                    ]
                  }
                ) })
              ]
            }
          )
        ]
      }
    )
  ] });
}
export {
  OrderConfirmationPage as default
};
