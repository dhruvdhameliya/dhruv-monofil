import { g as createLucideIcon, b0 as useSampleRequests, b1 as useSubmitSampleRequest, r as reactExports, j as jsxRuntimeExports, q as Label, I as Input, a as Button, B as Badge, f as ue, b2 as SampleStatus } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { T as Textarea } from "./textarea-Degx80Ze.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
      key: "18mbvz"
    }
  ],
  ["path", { d: "M6.453 15h11.094", key: "3shlmq" }],
  ["path", { d: "M8.5 2h7", key: "csnxdl" }]
];
const FlaskConical = createLucideIcon("flask-conical", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 16h6", key: "100bgy" }],
  ["path", { d: "M19 13v6", key: "85cyf1" }],
  [
    "path",
    {
      d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
      key: "e7tb2h"
    }
  ],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }]
];
const PackagePlus = createLucideIcon("package-plus", __iconNode);
const STATUS_COLORS = {
  [SampleStatus.Pending]: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  [SampleStatus.Processing]: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  [SampleStatus.Dispatched]: "bg-purple-500/10 text-purple-600 border-purple-500/30",
  [SampleStatus.Delivered]: "bg-green-500/10 text-green-600 border-green-500/30"
};
function SamplesPage() {
  const { data: requests, isLoading } = useSampleRequests();
  const submitMutation = useSubmitSampleRequest();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    productName: "",
    productId: "",
    targetApplication: "",
    colorCodeRef: "",
    shippingAddress: ""
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.productId.trim() || !form.targetApplication.trim() || !form.shippingAddress.trim()) {
      ue.error("Please fill in all required fields.");
      return;
    }
    submitMutation.mutate(
      {
        productId: form.productId.trim(),
        targetApplication: form.targetApplication.trim(),
        colorCodeRef: form.colorCodeRef.trim() || void 0,
        shippingAddress: form.shippingAddress.trim()
      },
      {
        onSuccess: () => {
          ue.success("Sample request submitted successfully.");
          setForm({
            productName: "",
            productId: "",
            targetApplication: "",
            colorCodeRef: "",
            shippingAddress: ""
          });
          setShowForm(false);
        },
        onError: (e2) => ue.error(e2.message)
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container max-w-3xl mx-auto px-4 py-10 space-y-10",
      "data-ocid": "samples.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Request a Production Sample" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Request a custom production sample spool matched to your specific application and color requirements." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowForm((v) => !v),
              className: "w-full flex items-center justify-between px-6 py-4 hover:bg-muted/20 transition-colors",
              "data-ocid": "samples.toggle_form_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm font-semibold text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-4 w-4 text-primary" }),
                  "Request New Sample"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(PackagePlus, { className: "h-4 w-4 text-muted-foreground" })
              ]
            }
          ),
          showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 px-6 pb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "product-name", children: [
                  "Product / Item Name",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "product-name",
                    placeholder: "e.g. Premium Monofilament Yarn 0.40mm",
                    value: form.productName,
                    onChange: (e) => setForm((f) => ({ ...f, productName: e.target.value })),
                    "data-ocid": "samples.product_name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "product-id", children: [
                  "Product / SKU ID ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "product-id",
                    placeholder: "e.g. MONO-0.40MM-CLEAR",
                    value: form.productId,
                    onChange: (e) => setForm((f) => ({ ...f, productId: e.target.value })),
                    "data-ocid": "samples.product_id_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "target-application", children: [
                  "Target Application ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "target-application",
                    placeholder: "e.g. High-Speed Embroidery, Sequins, Cord Stitching",
                    value: form.targetApplication,
                    onChange: (e) => setForm((f) => ({
                      ...f,
                      targetApplication: e.target.value
                    })),
                    "data-ocid": "samples.target_application_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "color-code", children: "Color Code Reference (Optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "color-code",
                    placeholder: "e.g. Pantone 2593 C",
                    value: form.colorCodeRef,
                    onChange: (e) => setForm((f) => ({ ...f, colorCodeRef: e.target.value })),
                    "data-ocid": "samples.color_code_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "shipping-address", children: [
                "Sample Shipping Address",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "shipping-address",
                  placeholder: "Full delivery address for the sample spool",
                  rows: 3,
                  value: form.shippingAddress,
                  onChange: (e) => setForm((f) => ({ ...f, shippingAddress: e.target.value })),
                  "data-ocid": "samples.shipping_address_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  className: "gap-2",
                  disabled: submitMutation.isPending,
                  "data-ocid": "samples.submit_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(PackagePlus, { className: "h-4 w-4" }),
                    submitMutation.isPending ? "Submitting…" : "Submit Sample Request"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: () => setShowForm(false),
                  "data-ocid": "samples.cancel_form_button",
                  children: "Cancel"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-4", children: "My Sample Requests" }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }, i)) }),
          !isLoading && requests && requests.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-10 text-center",
              "data-ocid": "samples.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-8 w-8 text-muted-foreground/40 mx-auto mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No sample requests yet. Submit your first request above." })
              ]
            }
          ),
          !isLoading && requests && requests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground", children: "Request ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground", children: "Product" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground hidden sm:table-cell", children: "Target Application" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground hidden md:table-cell", children: "Submitted" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: requests.map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-t border-border hover:bg-muted/20 transition-colors",
                "data-ocid": `samples.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: req.requestId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-xs", children: req.productId }),
                    req.colorCodeRef && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                      "Color: ",
                      req.colorCodeRef
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden sm:table-cell", children: req.targetApplication }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: `border text-xs ${STATUS_COLORS[req.status] ?? ""}`,
                      variant: "outline",
                      children: req.status
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-xs text-muted-foreground hidden md:table-cell", children: req.createdAt ? new Date(
                    Number(req.createdAt) / 1e6
                  ).toLocaleDateString("en-IN") : "—" })
                ]
              },
              req.requestId
            )) })
          ] }) })
        ] })
      ]
    }
  );
}
export {
  SamplesPage as default
};
