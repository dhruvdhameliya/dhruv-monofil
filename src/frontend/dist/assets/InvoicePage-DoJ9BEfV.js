import { k as useParams, d as useAuthStore, aZ as useOrder, j as jsxRuntimeExports, L as Link, a as Button } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { A as ArrowLeft } from "./arrow-left-DF34TRNN.js";
import { P as Printer } from "./printer-I2x1kxmF.js";
import { D as Download } from "./download-DwT3iY90.js";
import { Q as QrCode } from "./qr-code-B-YT_g5K.js";
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  }).format(amount);
}
function InvoicePage() {
  const params = useParams({ strict: false });
  const orderId = params.orderId ? BigInt(params.orderId) : null;
  const { user } = useAuthStore();
  const { data: orderData, isLoading } = useOrder(orderId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto px-4 py-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-96 w-full" })
    ] });
  }
  if (!orderData) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto px-4 py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Order not found." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-2" }),
        " Back to Orders"
      ] }) })
    ] });
  }
  const subtotal = orderData.totalPrice - orderData.discountAmount;
  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const grandTotal = subtotal + cgst + sgst;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container max-w-4xl mx-auto px-4 py-8",
      "data-ocid": "invoice.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6 print:hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-2" }),
            " Back to Orders"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => window.print(),
                "data-ocid": "invoice.print_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4 mr-2" }),
                  " Print"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: () => window.print(),
                "data-ocid": "invoice.download_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4 mr-2" }),
                  " Download PDF"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl shadow-sm p-8 space-y-8",
            id: "invoice-print-area",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-2xl tracking-tight text-foreground", children: "DHRUV MONOFIL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: "BY BRAHMANI CREATION" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-0.5 text-sm text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Industrial Sector-4, Diamond Park," }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Surat, Gujarat – 395006" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "GSTI:" }),
                      " ",
                      "24AOTPD7444JZL"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Email:" }),
                      " ",
                      "dhruvmonofil@gmail.com"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-muted-foreground mb-1", children: "Official Statement" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-light tracking-widest text-foreground", children: "TAX INVOICE" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block mt-2 border border-green-600 text-green-700 bg-green-50 text-xs font-bold px-3 py-1 uppercase tracking-wide", children: "AUTHENTICATED DIGITAL RECORD" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 text-sm text-muted-foreground space-y-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Invoice:" }),
                      " ",
                      "#DM-",
                      orderData.id.toString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Date:" }),
                      " ",
                      formatDate(orderData.createdAt)
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider border-b border-foreground pb-1 mb-2", children: "Corporate Office" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: "Dhruv Monofil" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Diamond Park, Surat 395006" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider border-b border-foreground pb-1 mb-2", children: "Billing & Shipping To" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: orderData.shippingAddress.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: orderData.shippingAddress.line1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    orderData.shippingAddress.city,
                    ",",
                    " ",
                    orderData.shippingAddress.state,
                    " –",
                    " ",
                    orderData.shippingAddress.pincode
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-muted-foreground", children: [
                    "Mobile: ",
                    orderData.shippingAddress.phone
                  ] }),
                  (user == null ? void 0 : user.email) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Email: ",
                    user.email
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-bold uppercase tracking-wider border-b border-foreground pb-1 mb-2", children: "Tracking & Parameters" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Order ID:" }),
                    " ",
                    "ORD-",
                    orderData.id.toString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Tracking:" }),
                    " ",
                    orderData.trackingId ?? "Pending"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Payment:" }),
                    " ",
                    orderData.paymentMethod.__kind__
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b-2 border-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 text-xs uppercase tracking-wide", children: "Idx" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 text-xs uppercase tracking-wide", children: "Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-2 text-xs uppercase tracking-wide", children: "HSN" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 text-xs uppercase tracking-wide", children: "Rate" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-2 text-xs uppercase tracking-wide", children: "Qty" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right py-2 text-xs uppercase tracking-wide", children: "Total" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orderData.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "border-b border-border",
                    "data-ocid": `invoice.item.${i + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 text-muted-foreground text-center", children: String(i + 1).padStart(2, "0") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 font-medium", children: item.productName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 text-center text-muted-foreground", children: "54041100" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 text-right", children: [
                        formatCurrency(item.pricePerKg),
                        "/kg"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 text-center", children: [
                        item.quantityKg,
                        "kg"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 text-right font-medium", children: formatCurrency(item.pricePerKg * item.quantityKg) })
                    ]
                  },
                  item.productId.toString()
                )) })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[130px] h-[130px] border-2 border-black flex flex-col items-center justify-center bg-white gap-2 qr-placeholder", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { className: "h-14 w-14 text-black" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[8px] font-bold text-black text-center leading-tight px-1", children: "SCAN HERE" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold uppercase tracking-widest text-center text-black", children: "SCAN HERE FOR DETAILS" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-muted-foreground", children: "Taxable Subtotal:" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-right font-bold", children: formatCurrency(subtotal) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-muted-foreground", children: "Central GST (9%):" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-right", children: formatCurrency(cgst) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-muted-foreground", children: "State GST (9%):" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-right", children: formatCurrency(sgst) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-muted-foreground", children: "Freight & Logistics:" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-right font-bold text-green-600", children: "FREE / GRANTED" })
                  ] }),
                  orderData.discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 text-muted-foreground", children: "Discount Applied:" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-1.5 text-right text-green-600", children: [
                      "-",
                      formatCurrency(orderData.discountAmount)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pt-4 text-lg font-bold text-foreground", children: "Grand Total:" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "pt-4 text-right text-lg font-bold text-foreground", children: formatCurrency(grandTotal) })
                  ] })
                ] }) }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l-4 border-foreground pl-4 text-xs text-muted-foreground space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold uppercase tracking-wide text-foreground mb-1", children: "Declarations & Standard Terms" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "1. All items supplied are subject to strict commercial quality controls under manufacturing guidelines of",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Dhruv Monofil" }),
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "2. Commercial distribution and taxation are authorized strictly under GSTI: ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "24AOTPD7444JZL" }),
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "3. This document constitutes an authenticated, computer-generated transaction record requiring no physical signature." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 text-center text-xs text-muted-foreground", children: [
                "Thank you for choosing",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "DHRUV MONOFIL BY BRAHMANI CREATION" })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  InvoicePage as default
};
