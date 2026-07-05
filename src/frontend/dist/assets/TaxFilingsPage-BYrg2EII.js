import { r as reactExports, a_ as useTaxSummary, j as jsxRuntimeExports, a as Button, q as Label, I as Input } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { C as Calendar } from "./calendar-QCG26-4B.js";
import { F as FileText } from "./file-text-BWN63xgI.js";
import { D as Download } from "./download-DwT3iY90.js";
function formatCurrency(val) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  }).format(Number(val));
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN");
}
function getQuickRange(kind) {
  const now = /* @__PURE__ */ new Date();
  if (kind === "month") {
    const from = new Date(now.getFullYear(), now.getMonth(), 1);
    return {
      from: from.getTime(),
      to: now.getTime(),
      fromStr: from.toISOString().slice(0, 10),
      toStr: now.toISOString().slice(0, 10)
    };
  }
  if (kind === "lastMonth") {
    const from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const to = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    return {
      from: from.getTime(),
      to: to.getTime(),
      fromStr: from.toISOString().slice(0, 10),
      toStr: to.toISOString().slice(0, 10)
    };
  }
  const qStart = new Date(
    now.getFullYear(),
    Math.floor(now.getMonth() / 3) * 3,
    1
  );
  return {
    from: qStart.getTime(),
    to: now.getTime(),
    fromStr: qStart.toISOString().slice(0, 10),
    toStr: now.toISOString().slice(0, 10)
  };
}
function TaxFilingsPage() {
  const now = Date.now();
  const firstOfMonth = /* @__PURE__ */ new Date();
  firstOfMonth.setDate(1);
  firstOfMonth.setHours(0, 0, 0, 0);
  const [fromTs, setFromTs] = reactExports.useState(firstOfMonth.getTime());
  const [toTs, setToTs] = reactExports.useState(now);
  const [fromStr, setFromStr] = reactExports.useState(
    firstOfMonth.toISOString().slice(0, 10)
  );
  const [toStr, setToStr] = reactExports.useState((/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
  const [submitted, setSubmitted] = reactExports.useState(true);
  const { data, isLoading } = useTaxSummary(
    submitted ? fromTs * 1e6 : 0,
    submitted ? toTs * 1e6 : 0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container max-w-4xl mx-auto px-4 py-10 space-y-8",
      "data-ocid": "tax_filings.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: "@media print { .no-print { display: none !important; } }" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden print:block mb-6 border-b border-black pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold", children: "DHRUV MONOFIL BY BRAHMANI CREATION" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "GSTI: 24AOTPD7444JZL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Industrial Sector-4, Diamond Park, Surat, Gujarat – 395006" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Email: dhruvmonofil@gmail.com" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm mt-2", children: [
            "Statement Period: ",
            fromStr,
            " to ",
            toStr
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "B2B Tax Ledger & GST Filing Portal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "View and export your GST tax summary for any date range." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm font-semibold text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4 text-primary" }),
            "Select Date Range"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex flex-wrap gap-2 no-print",
              "data-ocid": "tax_filings.quick_filters",
              children: [
                { label: "Current Month", kind: "month" },
                { label: "Last Month", kind: "lastMonth" },
                { label: "Current Quarter", kind: "quarter" }
              ].map(({ label, kind }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  "data-ocid": `tax_filings.quick_filter.${kind}`,
                  onClick: () => {
                    const r = getQuickRange(kind);
                    setFromTs(r.from);
                    setToTs(r.to);
                    setFromStr(r.fromStr);
                    setToStr(r.toStr);
                    setSubmitted(true);
                  },
                  children: label
                },
                kind
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 no-print", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "from-date", children: "From" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "from-date",
                  type: "date",
                  value: fromStr,
                  onChange: (e) => {
                    setFromStr(e.target.value);
                    setFromTs(new Date(e.target.value).getTime());
                  },
                  "data-ocid": "tax_filings.from_date_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "to-date", children: "To" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "to-date",
                  type: "date",
                  value: toStr,
                  onChange: (e) => {
                    setToStr(e.target.value);
                    setToTs(new Date(e.target.value).getTime());
                  },
                  "data-ocid": "tax_filings.to_date_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: () => setSubmitted(true),
                "data-ocid": "tax_filings.generate_button",
                children: "Generate Report"
              }
            ) })
          ] })
        ] }),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, i)) }),
        data && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
            { label: "Total Orders", value: data.orderCount.toString() },
            {
              label: "Taxable Amount",
              value: formatCurrency(data.totalTaxableAmount)
            },
            {
              label: "Total CGST (9%)",
              value: formatCurrency(data.totalCGST)
            },
            {
              label: "Total SGST (9%)",
              value: formatCurrency(data.totalSGST)
            },
            {
              label: "Grand Tax Total",
              value: formatCurrency(data.totalCGST + data.totalSGST)
            }
          ].map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-lg p-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: card.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-foreground mt-1", children: card.value })
              ]
            },
            card.label
          )) }),
          data.orders.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wide", children: "Order ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wide", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs uppercase tracking-wide", children: "Taxable" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs uppercase tracking-wide", children: "CGST" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs uppercase tracking-wide", children: "SGST" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs uppercase tracking-wide", children: "Total Tax" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: data.orders.map((line, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-t border-border hover:bg-muted/30 transition-colors",
                "data-ocid": `tax_filings.row.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: line.orderId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: formatDate(line.date) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: formatCurrency(line.taxableAmount) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: formatCurrency(line.cgst) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: formatCurrency(line.sgst) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-semibold", children: formatCurrency(line.totalTax) })
                ]
              },
              line.orderId
            )) })
          ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-12 text-center",
              "data-ocid": "tax_filings.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-10 w-10 text-muted-foreground mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No tax records found for this date range." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              className: "gap-2 no-print",
              onClick: () => window.print(),
              "data-ocid": "tax_filings.export_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
                " Export Financial Statement"
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  TaxFilingsPage as default
};
