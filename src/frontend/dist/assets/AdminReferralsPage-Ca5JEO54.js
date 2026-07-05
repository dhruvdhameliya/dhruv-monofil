import { g as createLucideIcon, r as reactExports, aj as DiscountType, x as useActor, Q as useQueryClient, K as useQuery, N as useMutation, j as jsxRuntimeExports, ak as Dialog, al as DialogTrigger, a as Button, am as DialogContent, an as DialogHeader, ao as DialogTitle, q as Label, I as Input, ap as DialogFooter, O as LoaderCircle, T as Tag, B as Badge, f as ue, y as createActor } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { P as Plus } from "./plus-Rwuyjq1N.js";
import { C as Check } from "./check-Daa3uZlr.js";
import { f as format } from "./format-BztHtY6s.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
function generateCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(
    { length: 8 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}
function AdminReferralsPage() {
  const [open, setOpen] = reactExports.useState(false);
  const [code, setCode] = reactExports.useState(generateCode());
  const [discountType, setDiscountType] = reactExports.useState(
    DiscountType.Percentage
  );
  const [discountValue, setDiscountValue] = reactExports.useState("");
  const [maxUses, setMaxUses] = reactExports.useState("");
  const [expiresAt, setExpiresAt] = reactExports.useState("");
  const [copied, setCopied] = reactExports.useState(null);
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const { data: codes, isLoading } = useQuery({
    queryKey: ["admin", "referral-codes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReferralCodes();
    },
    enabled: !!actor && !isFetching
  });
  const createMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      const input = {
        code,
        discountType,
        discountValue: Number.parseFloat(discountValue),
        maxUses: maxUses ? BigInt(maxUses) : void 0,
        expiresAt: expiresAt ? BigInt(new Date(expiresAt).getTime() * 1e6) : void 0
      };
      const r = await actor.createReferralCode(input);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      ue.success("Referral code created");
      qc.invalidateQueries({ queryKey: ["admin", "referral-codes"] });
      setOpen(false);
      setDiscountValue("");
      setMaxUses("");
      setExpiresAt("");
      setCode(generateCode());
    },
    onError: (e) => ue.error(e.message)
  });
  const copyCode = (c) => {
    navigator.clipboard.writeText(c);
    setCopied(c);
    setTimeout(() => setCopied(null), 2e3);
    ue.success("Code copied to clipboard");
  };
  const fmtDate = (ts) => ts ? format(new Date(Number(ts / 1000000n)), "dd MMM yyyy") : "No expiry";
  const isExpired = (code2) => {
    if (!code2.expiresAt) return false;
    return Number(code2.expiresAt / 1000000n) < Date.now();
  };
  const isMaxed = (code2) => {
    if (!code2.maxUses) return false;
    return code2.usageCount >= code2.maxUses;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "admin_referrals.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Referral Codes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          (codes == null ? void 0 : codes.length) ?? 0,
          " codes created"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open, onOpenChange: setOpen, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "gap-2 font-semibold",
            "data-ocid": "admin_referrals.create_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              " Create Code"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-md",
            "data-ocid": "admin_referrals.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Create Referral Code" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium uppercase tracking-wider text-muted-foreground", children: "Code" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        value: code,
                        onChange: (e) => setCode(e.target.value.toUpperCase()),
                        className: "font-mono tracking-widest uppercase",
                        "data-ocid": "admin_referrals.code_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        className: "px-3",
                        onClick: () => setCode(generateCode()),
                        "aria-label": "Generate new code",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium uppercase tracking-wider text-muted-foreground", children: "Discount Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [
                    {
                      value: DiscountType.Percentage,
                      label: "Percentage (%)",
                      sub: "e.g. 10% off"
                    },
                    {
                      value: DiscountType.Fixed,
                      label: "Fixed Amount (₹)",
                      sub: "e.g. ₹500 off"
                    }
                  ].map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setDiscountType(opt.value),
                      className: `p-3 rounded-lg border text-left text-xs transition-smooth ${discountType === opt.value ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/40 text-foreground"}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: opt.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-0.5", children: opt.sub })
                      ]
                    },
                    opt.value
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium", children: discountType === DiscountType.Percentage ? "Discount (%)" : "Discount Amount (₹)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: "0",
                      max: discountType === DiscountType.Percentage ? "100" : void 0,
                      step: "0.01",
                      value: discountValue,
                      onChange: (e) => setDiscountValue(e.target.value),
                      placeholder: discountType === DiscountType.Percentage ? "e.g. 10" : "e.g. 500",
                      required: true,
                      "data-ocid": "admin_referrals.discount_value_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium", children: "Max Uses (optional)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "number",
                        min: "1",
                        value: maxUses,
                        onChange: (e) => setMaxUses(e.target.value),
                        placeholder: "Unlimited",
                        "data-ocid": "admin_referrals.max_uses_input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium", children: "Expiry Date (optional)" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "date",
                        value: expiresAt,
                        onChange: (e) => setExpiresAt(e.target.value),
                        "data-ocid": "admin_referrals.expiry_input"
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setOpen(false),
                    "data-ocid": "admin_referrals.cancel_button",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: () => createMutation.mutate(),
                    disabled: createMutation.isPending || !discountValue,
                    className: "gap-2",
                    "data-ocid": "admin_referrals.confirm_button",
                    children: [
                      createMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-4 w-4" }),
                      "Create Code"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-sm", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: Array.from({ length: 4 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, i)
    )) }) : (codes ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-14 text-muted-foreground",
        "data-ocid": "admin_referrals.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-10 w-10 mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No referral codes yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Create your first code to start rewarding customers" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: [
        "Code",
        "Discount",
        "Max Uses",
        "Used",
        "Expiry",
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: (codes ?? []).map((rc, i) => {
        const expired = isExpired(rc);
        const maxed = isMaxed(rc);
        const inactive = !rc.isActive || expired || maxed;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/30 transition-colors",
            "data-ocid": `admin_referrals.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-foreground tracking-wider text-xs bg-muted px-2 py-1 rounded", children: rc.code }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: rc.discountType === DiscountType.Percentage ? `${rc.discountValue}%` : `₹${rc.discountValue}` }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: rc.maxUses ? String(rc.maxUses) : "∞" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: maxed ? "text-destructive font-semibold" : "text-foreground",
                  children: String(rc.usageCount)
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground", children: fmtDate(rc.expiresAt) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: inactive ? "bg-muted text-muted-foreground border-border text-xs" : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs",
                  children: expired ? "Expired" : maxed ? "Maxed" : rc.isActive ? "Active" : "Inactive"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "h-7 w-7 p-0 text-muted-foreground hover:text-foreground",
                  onClick: () => copyCode(rc.code),
                  "aria-label": "Copy code",
                  "data-ocid": `admin_referrals.copy_button.${i + 1}`,
                  children: copied === rc.code ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5 text-emerald-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3.5 w-3.5" })
                }
              ) })
            ]
          },
          String(rc.id)
        );
      }) })
    ] }) }) })
  ] });
}
export {
  AdminReferralsPage as default
};
