import { r as reactExports, x as useActor, Q as useQueryClient, K as useQuery, N as useMutation, j as jsxRuntimeExports, B as Badge, a as Button, v as ShoppingBag, P as Package, L as Link, f as ue, y as createActor } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, C as CircleX } from "./tabs-9NqschbI.js";
import { D as Download } from "./download-DwT3iY90.js";
import { C as CircleCheckBig } from "./circle-check-big-DtHcVNOH.js";
import { T as Truck } from "./truck-CIpVFWiN.js";
import { A as ArrowRight } from "./arrow-right-CB-QOe0Q.js";
import { f as format } from "./format-BztHtY6s.js";
import "./index-Cxe9HWNm.js";
import "./index-rWlPRj6d.js";
const getKind = (v) => (v == null ? void 0 : v.__kind__) ?? String(v);
const STATUS_TABS = [
  { value: "all", label: "All" },
  { value: "Pending", label: "Pending" },
  { value: "Confirmed", label: "Confirmed" },
  { value: "Shipped", label: "Shipped" },
  { value: "Delivered", label: "Delivered" },
  { value: "Cancelled", label: "Cancelled" },
  { value: "CanceledByCustomer", label: "Customer Cancelled" }
];
const STATUS_CONFIG = {
  Pending: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    icon: Package
  },
  Confirmed: {
    label: "Confirmed",
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    icon: CircleCheckBig
  },
  Shipped: {
    label: "Shipped",
    className: "bg-violet-500/10 text-violet-600 border-violet-500/20",
    icon: Truck
  },
  Delivered: {
    label: "Delivered",
    className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    icon: CircleCheckBig
  },
  Cancelled: {
    label: "Cancelled",
    className: "bg-destructive/10 text-destructive border-destructive/20",
    icon: CircleX
  },
  CanceledByCustomer: {
    label: "Cancelled by Customer",
    className: "bg-destructive/10 text-destructive border-destructive/20",
    icon: CircleX
  }
};
function AdminOrdersPage() {
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const { data: orders, isLoading } = useQuery({
    queryKey: ["admin", "all-orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e4,
    refetchOnMount: "always",
    staleTime: 0
  });
  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      statusKind
    }) => {
      if (!actor) throw new Error("No actor");
      const statusVal = { __kind__: statusKind };
      const r = await actor.updateOrderStatus(id, statusVal, null);
      if (getKind(r) === "err") throw new Error(r.err);
    },
    onSuccess: (_, { statusKind }) => {
      ue.success(`Order marked as ${statusKind}`);
      qc.invalidateQueries({ queryKey: ["admin", "all-orders"] });
    },
    onError: (e) => ue.error(e.message)
  });
  const filtered = (orders ?? []).filter(
    (o) => activeTab === "all" ? true : getKind(o.status) === activeTab
  ).sort((a, b) => Number(b.createdAt - a.createdAt));
  const fmtCurrency = (v) => new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(v);
  const fmtDate = (ts) => format(new Date(Number(ts / 1000000n)), "dd MMM yy");
  const fmtOrderId = (id) => `#${String(id).padStart(5, "0")}`;
  const pendingCount = (orders ?? []).filter(
    (o) => getKind(o.status) === "Pending"
  ).length;
  const confirmedToday = (orders ?? []).filter((o) => {
    if (getKind(o.status) !== "Confirmed") return false;
    const d = new Date(Number(o.updatedAt / 1000000n));
    const now = /* @__PURE__ */ new Date();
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
        "Status"
      ],
      ...(orders ?? []).map((o) => [
        fmtOrderId(o.id),
        o.shippingAddress.name,
        fmtDate(o.createdAt),
        o.items.map((i) => i.productName).join("; "),
        o.totalKg.toFixed(1),
        o.totalPrice.toFixed(2),
        getKind(o.status)
      ])
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    ue.success("CSV exported");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "admin_orders.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1.5", children: [
          pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "bg-amber-500/10 text-amber-600 border-amber-500/20 text-xs",
              children: [
                pendingCount,
                " pending"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "bg-blue-500/10 text-blue-600 border-blue-500/20 text-xs",
              children: [
                confirmedToday,
                " confirmed today"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "gap-2 text-xs",
          onClick: exportCSV,
          "data-ocid": "admin_orders.export_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
            " Export CSV"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { value: activeTab, onValueChange: setActiveTab, children: /* @__PURE__ */ jsxRuntimeExports.jsx(TabsList, { className: "bg-card border border-border h-9 gap-0.5", children: STATUS_TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      TabsTrigger,
      {
        value: t.value,
        className: "text-xs px-3 h-7 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
        "data-ocid": `admin_orders.filter_tab_${t.value}`,
        children: [
          t.label,
          t.value !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 font-mono", children: [
            "(",
            (orders ?? []).filter((o) => getKind(o.status) === t.value).length,
            ")"
          ] })
        ]
      },
      t.value
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-sm", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: Array.from({ length: 6 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)
    )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-muted-foreground",
        "data-ocid": "admin_orders.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-12 w-12 mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No orders found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Orders will appear here when customers place them" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: [
        "Order",
        "Customer",
        "Date",
        "Items",
        "Total",
        "Status",
        "Actions"
      ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: filtered.map((order, i) => {
        const kindKey = getKind(order.status);
        const cfg = STATUS_CONFIG[kindKey] ?? STATUS_CONFIG.Pending;
        const Icon = cfg.icon;
        const isCanceledByCustomer = kindKey === "CanceledByCustomer";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/30 transition-colors",
            "data-ocid": `admin_orders.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-xs text-foreground", children: fmtOrderId(order.id) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: order.shippingAddress.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate max-w-[140px]", children: order.shippingAddress.city }),
                isCanceledByCustomer && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 space-y-0.5 border-t border-destructive/10 pt-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground font-mono", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground/70", children: "Account ID:" }),
                    " ",
                    String(order.customerId).slice(0, 20),
                    "…"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground/70", children: "Phone:" }),
                    " ",
                    order.shippingAddress.phone
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground/70", children: "Address:" }),
                    " ",
                    order.shippingAddress.line1,
                    ",",
                    " ",
                    order.shippingAddress.city,
                    ",",
                    " ",
                    order.shippingAddress.state,
                    " -",
                    " ",
                    order.shippingAddress.pincode
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: fmtDate(order.createdAt) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-foreground", children: [
                  order.items.length,
                  " item",
                  order.items.length > 1 ? "s" : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
                  order.totalKg.toFixed(1),
                  " kg"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-xs text-foreground", children: fmtCurrency(order.totalPrice) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: `text-xs font-medium px-2 py-0.5 gap-1 ${cfg.className}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-2.5 w-2.5" }),
                    cfg.label
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                kindKey === "Pending" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "h-7 text-xs border-blue-500/30 text-blue-600 hover:bg-blue-500/10",
                    onClick: () => updateMutation.mutate({
                      id: order.id,
                      statusKind: "Confirmed"
                    }),
                    disabled: updateMutation.isPending,
                    "data-ocid": `admin_orders.confirm_button.${i + 1}`,
                    children: "Confirm"
                  }
                ),
                kindKey === "Confirmed" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "h-7 text-xs border-violet-500/30 text-violet-600 hover:bg-violet-500/10",
                    onClick: () => updateMutation.mutate({
                      id: order.id,
                      statusKind: "Shipped"
                    }),
                    disabled: updateMutation.isPending,
                    "data-ocid": `admin_orders.ship_button.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "h-3 w-3 mr-1" }),
                      "Ship"
                    ]
                  }
                ),
                kindKey === "Shipped" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "h-7 text-xs border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10",
                    onClick: () => updateMutation.mutate({
                      id: order.id,
                      statusKind: "Delivered"
                    }),
                    disabled: updateMutation.isPending,
                    "data-ocid": `admin_orders.deliver_button.${i + 1}`,
                    children: "Delivered"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/admin/orders/$orderId",
                    params: { orderId: String(order.id) },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "ghost",
                        size: "sm",
                        className: "h-7 text-xs gap-1 text-primary",
                        children: [
                          "View ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "h-7 text-xs gap-1",
                    onClick: () => window.open(
                      `/admin/orders/${String(order.id)}/packing-slip`,
                      "_blank"
                    ),
                    "data-ocid": `admin_orders.packing_slip_button.${i + 1}`,
                    children: "Packing Slip"
                  }
                )
              ] }) })
            ]
          },
          String(order.id)
        );
      }) })
    ] }) }) })
  ] });
}
export {
  AdminOrdersPage as default
};
