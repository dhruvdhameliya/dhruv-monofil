import { g as createLucideIcon, l as useNavigate, d as useAuthStore, J as useInternetIdentity, x as useActor, r as reactExports, V as useCancelOrder, W as useReorderReminder, K as useQuery, j as jsxRuntimeExports, m as motion, L as Link, C as ChevronRight, a as Button, f as ue, X, P as Package, v as ShoppingBag, y as createActor } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { S as StatusBadge } from "./AccountPage-Cfltl1SZ.js";
import { T as TriangleAlert } from "./triangle-alert-C4e4kkgc.js";
import { F as Funnel } from "./funnel-DJZajQIY.js";
import { C as Calendar } from "./calendar-QCG26-4B.js";
import { D as DollarSign } from "./dollar-sign-BNXmjwqe.js";
import "./map-pin-DGtiLR4c.js";
import "./file-text-BWN63xgI.js";
import "./qr-code-B-YT_g5K.js";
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
  ["circle", { cx: "12", cy: "5", r: "3", key: "rqqgnr" }],
  [
    "path",
    {
      d: "M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z",
      key: "56o5sh"
    }
  ]
];
const Weight = createLucideIcon("weight", __iconNode);
const STATUS_FILTERS = [
  "All",
  "Pending",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled"
];
const getKind = (v) => (v == null ? void 0 : v.__kind__) ?? String(v);
function fmt(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function OrdersPage() {
  const _navigate = useNavigate();
  const { user: _user } = useAuthStore();
  const { identity: _identity } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const [filter, setFilter] = reactExports.useState("All");
  const [reminderDismissed, setReminderDismissed] = reactExports.useState(false);
  const cancelOrder = useCancelOrder();
  const { data: reorderReminder } = useReorderReminder();
  const { data: orders, isLoading } = useQuery({
    queryKey: ["myOrders"],
    queryFn: async () => actor ? actor.getMyOrders() : [],
    enabled: !!actor && !isFetching
  });
  const filtered = (orders ?? []).filter(
    (o) => filter === "All" || getKind(o.status) === filter
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "orders.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/account",
                className: "hover:text-foreground transition-colors",
                "data-ocid": "orders.account_breadcrumb",
                children: "Account"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Orders" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "My Orders" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: isLoading ? "Loading..." : `${(orders ?? []).length} total order${(orders ?? []).length !== 1 ? "s" : ""}` })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [
      reorderReminder && !reminderDismissed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-amber-50 border border-amber-300 rounded-lg p-4 mb-4 flex items-start gap-3",
          "data-ocid": "orders.smart_reminder_banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-amber-900", children: "SMART REMINDER" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-amber-800 mt-0.5", children: [
                "Based on your order history, you may be running low on",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: reorderReminder.productName }),
                ". Would you like to review your standard re-order?"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  size: "sm",
                  className: "mt-2 bg-amber-600 hover:bg-amber-700 text-white",
                  "data-ocid": "orders.review_reorder_button",
                  onClick: () => {
                    _navigate({ to: "/products" });
                    ue.success("Cart pre-filled with your last order items");
                  },
                  children: "Review Re-Order Cart"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setReminderDismissed(true),
                className: "flex-shrink-0 text-amber-500 hover:text-amber-700 transition-colors",
                "aria-label": "Dismiss reminder",
                "data-ocid": "orders.dismiss_reminder_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.05 },
          className: "flex items-center gap-2 mb-6 overflow-x-auto pb-1",
          "data-ocid": "orders.filter_tabs",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-4 w-4 text-muted-foreground flex-shrink-0" }),
            STATUS_FILTERS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setFilter(s),
                "data-ocid": `orders.filter.${s.toLowerCase()}`,
                className: `flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth ${filter === s ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
                children: [
                  s,
                  s !== "All" && orders && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 text-xs opacity-70", children: [
                    "(",
                    orders.filter((o) => getKind(o.status) === s).length,
                    ")"
                  ] })
                ]
              },
              s
            ))
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full rounded-xl" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "flex flex-col items-center justify-center py-20 text-center",
          "data-ocid": "orders.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-muted/40 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-10 w-10 text-muted-foreground/40" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground", children: filter === "All" ? "No orders yet" : `No ${filter} orders` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1 max-w-xs", children: filter === "All" ? "Your order history will appear here once you've made a purchase." : `You have no orders with ${filter} status.` }),
            filter === "All" && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "mt-6",
                "data-ocid": "orders.start_shopping_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4 mr-2" }),
                  " Start Shopping"
                ]
              }
            ) })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.04 },
          "data-ocid": `orders.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/account/orders/$orderId",
              params: { orderId: order.id.toString() },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 hover:border-primary/40 hover:shadow-md transition-smooth cursor-pointer group", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-6 w-6 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-foreground text-base", children: [
                        "#DM-",
                        order.id.toString().padStart(4, "0")
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: getKind(order.status) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mt-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5" }),
                        fmt(order.createdAt)
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-3.5 w-3.5" }),
                        order.items.length,
                        " product",
                        order.items.length !== 1 ? "s" : ""
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Weight, { className: "h-3.5 w-3.5" }),
                        order.totalKg.toFixed(2),
                        " kg"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap gap-1", children: [
                      order.items.slice(0, 3).map((item, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs bg-muted/40 border border-border rounded-md px-2 py-0.5 text-muted-foreground truncate max-w-[160px]",
                          children: item.productName
                        },
                        j
                      )),
                      order.items.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted/40 border border-border rounded-md px-2 py-0.5 text-muted-foreground", children: [
                        "+",
                        order.items.length - 3,
                        " more"
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 justify-end", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-3.5 w-3.5 text-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-lg text-foreground", children: [
                        "₹",
                        order.totalPrice.toFixed(2)
                      ] })
                    ] }),
                    order.discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-green-400", children: [
                      "Saved ₹",
                      order.discountAmount.toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-1 text-xs text-primary group-hover:gap-2 transition-all", children: [
                      "View Details ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" })
                    ] })
                  ] })
                ] }),
                order.trackingId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Tracking ID:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-primary font-medium", children: order.trackingId })
                ] }),
                (getKind(order.status) === "Pending" || getKind(order.status) === "Confirmed") && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 pt-3 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "w-full rounded border border-red-500 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors",
                    disabled: cancelOrder.isPending,
                    "data-ocid": `orders.cancel_button.${i + 1}`,
                    onClick: (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      if (window.confirm(
                        "Are you sure you want to cancel this order?"
                      )) {
                        cancelOrder.mutate(BigInt(order.id));
                      }
                    },
                    children: "Cancel Order"
                  }
                ) })
              ] })
            }
          )
        },
        order.id.toString()
      )) })
    ] })
  ] });
}
export {
  OrdersPage as default
};
