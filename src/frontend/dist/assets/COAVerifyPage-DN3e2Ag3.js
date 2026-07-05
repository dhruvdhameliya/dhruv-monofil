import { r as reactExports, a$ as useCOAByBatchNo, j as jsxRuntimeExports, q as Label, I as Input, a as Button } from "./index-C-7wVi_8.js";
import { S as Search } from "./search-YIqTCU1u.js";
import { C as CircleCheck } from "./circle-check-B7pU_2LF.js";
import { D as Download } from "./download-DwT3iY90.js";
import { T as TriangleAlert } from "./triangle-alert-C4e4kkgc.js";
import { A as Award } from "./award-CSbbk4DT.js";
function COAVerifyPage() {
  const [batchInput, setBatchInput] = reactExports.useState("");
  const [searchBatch, setSearchBatch] = reactExports.useState("");
  const { data: coa, isLoading } = useCOAByBatchNo(searchBatch);
  const handleSearch = (e) => {
    e.preventDefault();
    setSearchBatch(batchInput.trim());
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container max-w-2xl mx-auto px-4 py-10 space-y-8",
      "data-ocid": "coa_verify.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Certificate of Authenticity Verification" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Enter the batch number printed on your Dhruv Monofil spool label to instantly verify its material authenticity and download your certificate." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "form",
          {
            onSubmit: handleSearch,
            className: "bg-card border border-border rounded-xl p-6 space-y-4",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "batch-no", children: "Batch Number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "batch-no",
                    placeholder: "e.g. DM-BATCH-2026-001",
                    value: batchInput,
                    onChange: (e) => setBatchInput(e.target.value),
                    className: "flex-1",
                    "data-ocid": "coa_verify.batch_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    disabled: !batchInput.trim() || isLoading,
                    "data-ocid": "coa_verify.search_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4 mr-1" }),
                      " Verify"
                    ]
                  }
                )
              ] })
            ] })
          }
        ),
        searchBatch && !isLoading && (coa ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-green-500/30 rounded-xl p-6 space-y-5",
            "data-ocid": "coa_verify.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-green-600" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-green-500/10 text-green-700 border border-green-500/30", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
                    " ✓ VERIFIED AUTHENTIC"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                    "Batch #",
                    coa.batchNo
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Product" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: coa.productName })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Yarn Diameter" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: coa.yarnDiameter })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Tensile Strength" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: coa.tensileStrength })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wide text-muted-foreground", children: "Material Composition" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: coa.materialComposition })
                  ] })
                ] })
              ] }),
              coa.pdfUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: coa.pdfUrl,
                  target: "_blank",
                  rel: "noreferrer",
                  "data-ocid": "coa_verify.download_link",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", className: "gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
                    " Download COA Certificate"
                  ] })
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-amber-50 border border-amber-300 rounded-xl p-6 space-y-3",
            "data-ocid": "coa_verify.error_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-amber-900", children: "Batch number pending verification" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-amber-800", children: [
                  "If you recently purchased this product, certificate verification may take 24–48 hours. For urgent queries, contact",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "mailto:dhruvmonofil@gmail.com",
                      className: "underline font-medium",
                      children: "dhruvmonofil@gmail.com"
                    }
                  ),
                  " ",
                  "or call your sales representative."
                ] })
              ] })
            ] })
          }
        )),
        !searchBatch && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-muted/30 border border-border rounded-xl p-10 text-center space-y-3",
            "data-ocid": "coa_verify.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "h-10 w-10 text-primary/40 mx-auto" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter a batch number above to verify material authenticity and download the Certificate of Authenticity." })
            ]
          }
        )
      ]
    }
  );
}
export {
  COAVerifyPage as default
};
