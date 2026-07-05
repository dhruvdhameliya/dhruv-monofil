import { k as useParams, x as useActor, r as reactExports, K as useQuery, j as jsxRuntimeExports, L as Link, a as Button, y as createActor } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { J as JsBarcode } from "./JsBarcode-CaoG5bnK.js";
import { A as ArrowLeft } from "./arrow-left-DF34TRNN.js";
import { P as Printer } from "./printer-I2x1kxmF.js";
function fmt(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function PackingSlipPage() {
  var _a;
  const { orderId } = useParams({ strict: false });
  const { actor, isFetching } = useActor(createActor);
  const barcodeRef = reactExports.useRef(null);
  const { data: order, isLoading } = useQuery({
    queryKey: ["admin", "order", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !isFetching && !!orderId
  });
  const barcodeValue = (order == null ? void 0 : order.trackingId) || ((_a = order == null ? void 0 : order.id) == null ? void 0 : _a.toString()) || orderId;
  reactExports.useEffect(() => {
    if (!barcodeRef.current || !barcodeValue) return;
    try {
      JsBarcode(barcodeRef.current, barcodeValue, {
        format: "CODE128",
        lineColor: "#000000",
        width: 2,
        height: 60,
        displayValue: true,
        fontSize: 14,
        fontOptions: "",
        font: "Inter",
        textAlign: "center",
        margin: 8
      });
    } catch {
    }
  }, [barcodeValue]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", "data-ocid": "packing_slip.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "print:hidden bg-card border-b border-border px-6 py-4 flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/admin/orders/$orderId",
          params: { orderId },
          "data-ocid": "packing_slip.back_link",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "ghost", size: "sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-2" }),
            " Back to Order"
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => window.print(),
          "data-ocid": "packing_slip.print_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4 mr-2" }),
            " Print Packing Slip"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[210mm] mx-auto px-8 py-10", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-64" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] }) : !order ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-20 text-muted-foreground", children: "Order not found." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-2 border-black text-center py-2 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-xs tracking-widest uppercase", children: "DELIVERY CHALLAN & PACKING SLIP — FOR LOGISTICS PURPOSES ONLY — NO FINANCIAL VALUE" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-extrabold tracking-wide text-foreground", children: "DHRUV MONOFIL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: "By Brahmani Creation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Industrial Sector-4, Diamond Park, Surat, Gujarat – 395006" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "GSTI: 24AOTPD7444JZL" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider font-semibold", children: "Packing Slip" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-bold text-foreground", children: [
            "#",
            orderId
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: fmt(order.createdAt) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-6 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider border-b-2 border-black pb-1 mb-2", children: "Ship To" }),
          order.shippingAddress ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-foreground space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: order.shippingAddress.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.line1 }),
            order.shippingAddress.line2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: order.shippingAddress.line2 }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              order.shippingAddress.city,
              ",",
              " ",
              order.shippingAddress.state,
              " –",
              " ",
              order.shippingAddress.pincode
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: order.shippingAddress.phone })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No shipping address" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider border-b-2 border-black pb-1 mb-2", children: "Tracking & Logistics" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Order ID: " }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                "#",
                orderId
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Tracking ID: " }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: order.trackingId || "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Courier: " }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "Delhivery Corporate" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "table",
        {
          className: "w-full border-collapse mb-8 text-sm",
          "data-ocid": "packing_slip.items_table",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b-2 border-black", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-2 text-left text-xs font-bold uppercase tracking-wide w-12", children: "#" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-2 text-left text-xs font-bold uppercase tracking-wide", children: "Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-2 text-center text-xs font-bold uppercase tracking-wide w-24", children: "HSN Code" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-2 px-2 text-center text-xs font-bold uppercase tracking-wide w-20", children: "Qty" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border",
                "data-ocid": `packing_slip.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-2 text-center text-muted-foreground", children: String(i + 1).padStart(2, "0") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: item.productName }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-2 text-center text-muted-foreground", children: "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-2 text-center font-semibold text-foreground", children: [
                    Number(item.quantityKg),
                    " kg"
                  ] })
                ]
              },
              item.productId || item.productName || String(i)
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-black px-4 py-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-muted-foreground", children: [
          "Total Package Qty:",
          " "
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-foreground", children: [
          order.items.reduce((s, it) => s + Number(it.quantityKg), 0).toFixed(2),
          " ",
          "kg"
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex flex-col items-center gap-1 mb-8",
          "data-ocid": "packing_slip.barcode",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { ref: barcodeRef, className: "max-w-xs" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l-4 border-black pl-3 text-xs text-muted-foreground mb-8 leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground uppercase tracking-wide mb-1", children: "Declarations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "1. This document is a packing slip only. No financial value is represented herein." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "2. All goods are subject to quality standards of Dhruv Monofil under GSTI: 24AOTPD7444JZL." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "3. This is a computer-generated document requiring no physical signature." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 text-center text-xs text-muted-foreground", children: [
        "Thank you for choosing",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "DHRUV MONOFIL BY BRAHMANI CREATION" })
      ] })
    ] }) })
  ] });
}
export {
  PackingSlipPage as default
};
