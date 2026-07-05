import { g as createLucideIcon, l as useNavigate, c as useCartStore, w as useCartTotal, d as useAuthStore, x as useActor, r as reactExports, j as jsxRuntimeExports, v as ShoppingBag, L as Link, a as Button, P as Package, A as AnimatePresence, m as motion, B as Badge, T as Tag, I as Input, f as ue, y as createActor } from "./index-C-7wVi_8.js";
import { S as Separator } from "./separator-DmtfJ-PH.js";
import { T as Trash2 } from "./trash-2-BKWLOofs.js";
import { P as Plus } from "./plus-Rwuyjq1N.js";
import { A as ArrowRight } from "./arrow-right-CB-QOe0Q.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode);
function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    removeItem,
    updateQuantity,
    applyReferralCode,
    removeReferralCode,
    referralCode,
    discountAmount
  } = useCartStore();
  const { subtotal, total, totalKg } = useCartTotal();
  const { user, openLoginModal } = useAuthStore();
  const { actor } = useActor(createActor);
  const [promoInput, setPromoInput] = reactExports.useState("");
  const [promoLoading, setPromoLoading] = reactExports.useState(false);
  const handleQuantityChange = (item, delta) => {
    const next = Math.max(
      0.1,
      Number.parseFloat((item.quantityKg + delta).toFixed(2))
    );
    updateQuantity(item.productId, next);
  };
  const handleManualQty = (item, val) => {
    const num = Number.parseFloat(val);
    if (!Number.isNaN(num) && num > 0) updateQuantity(item.productId, num);
  };
  const handleApplyPromo = async () => {
    if (!promoInput.trim()) return;
    setPromoLoading(true);
    try {
      const code = promoInput.trim().toUpperCase();
      const result = actor ? await actor.validateReferralCode(code) : null;
      if (result) {
        const discount = result.discountType.toString() === "Percentage" ? subtotal * result.discountValue / 100 : result.discountValue;
        applyReferralCode(code, discount);
        ue.success(
          `Referral code applied! You saved ₹${discount.toFixed(2)}`
        );
      } else {
        ue.error("Invalid or expired referral code");
      }
    } finally {
      setPromoLoading(false);
    }
  };
  const handleProceedCheckout = () => {
    if (!user) {
      openLoginModal("/checkout");
      return;
    }
    navigate({ to: "/checkout" });
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-24 h-24 rounded-full bg-muted flex items-center justify-center",
          "data-ocid": "cart.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-10 h-10 text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground mb-2", children: "Your cart is empty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "Looks like you haven't added any monofilament products yet. Browse our industrial-grade catalog." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "lg",
          className: "gap-2",
          "data-ocid": "cart.continue_shopping_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }),
            "Browse Products"
          ]
        }
      ) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold text-foreground", children: "Your Cart" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mt-1", children: [
        items.length,
        " product",
        items.length !== 1 ? "s" : "",
        " ·",
        " ",
        totalKg.toFixed(2),
        " kg total"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, x: -30, height: 0 },
          transition: { duration: 0.25, delay: index * 0.04 },
          "data-ocid": `cart.item.${index + 1}`,
          className: "bg-card border border-border rounded-xl p-4 sm:p-5 flex gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0", children: item.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.imageUrl,
                alt: item.productName,
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-8 h-8 text-muted-foreground" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground truncate", children: item.productName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1 mt-1", children: [
                    item.specs.diameter && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
                      "⌀ ",
                      item.specs.diameter
                    ] }),
                    item.specs.material && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: item.specs.material }),
                    item.specs.color && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: item.specs.color })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                    "₹",
                    item.pricePerKg.toLocaleString("en-IN", {
                      minimumFractionDigits: 2
                    }),
                    " ",
                    "/ kg"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeItem(item.productId),
                    className: "text-muted-foreground hover:text-destructive transition-colors p-1",
                    "aria-label": "Remove item",
                    "data-ocid": `cart.delete_button.${index + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 flex-wrap gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-input rounded-lg overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleQuantityChange(item, -0.5),
                      className: "px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                      "aria-label": "Decrease quantity",
                      "data-ocid": `cart.qty_decrease.${index + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "number",
                      min: "0.1",
                      step: "0.1",
                      value: item.quantityKg,
                      onChange: (e) => handleManualQty(item, e.target.value),
                      className: "w-16 text-center text-sm font-medium bg-transparent border-x border-input py-1.5 focus:outline-none text-foreground",
                      "data-ocid": `cart.qty_input.${index + 1}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 text-xs text-muted-foreground border-r border-input py-1.5", children: "kg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleQuantityChange(item, 0.5),
                      className: "px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                      "aria-label": "Increase quantity",
                      "data-ocid": `cart.qty_increase.${index + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary text-lg", children: [
                  "₹",
                  (item.pricePerKg * item.quantityKg).toLocaleString(
                    "en-IN",
                    { minimumFractionDigits: 2 }
                  )
                ] }) })
              ] })
            ] })
          ]
        },
        item.productId
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 sticky top-24 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "Order Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "referral-code-input",
              className: "text-sm font-medium text-muted-foreground",
              children: "Referral / Promo Code"
            }
          ),
          referralCode ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-lg px-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4 text-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-primary flex-1", children: referralCode }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: removeReferralCode,
                className: "text-muted-foreground hover:text-destructive text-xs",
                "data-ocid": "cart.remove_promo_button",
                children: "Remove"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Enter code",
                value: promoInput,
                onChange: (e) => setPromoInput(e.target.value.toUpperCase()),
                onKeyDown: (e) => e.key === "Enter" && handleApplyPromo(),
                className: "font-mono uppercase tracking-wider text-sm",
                "data-ocid": "cart.promo_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: handleApplyPromo,
                disabled: promoLoading || !promoInput.trim(),
                className: "shrink-0",
                "data-ocid": "cart.apply_promo_button",
                children: promoLoading ? "..." : "Apply"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              "Subtotal (",
              totalKg.toFixed(2),
              " kg)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
              "₹",
              subtotal.toLocaleString("en-IN", {
                minimumFractionDigits: 2
              })
            ] })
          ] }),
          discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Discount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-medium", children: [
              "-₹",
              discountAmount.toLocaleString("en-IN", {
                minimumFractionDigits: 2
              })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Calculated at checkout" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-baseline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-bold text-2xl text-primary", children: [
              "₹",
              total.toLocaleString("en-IN", { minimumFractionDigits: 2 })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              totalKg.toFixed(2),
              " kg"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            className: "w-full gap-2 text-base h-12",
            onClick: handleProceedCheckout,
            "data-ocid": "cart.checkout_button",
            children: [
              "Proceed to Checkout",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            className: "w-full",
            "data-ocid": "cart.continue_shopping_button",
            children: "Continue Shopping"
          }
        ) })
      ] }) })
    ] })
  ] });
}
export {
  CartPage as default
};
