import { k as useParams, l as useNavigate, n as useProduct, h as useProducts, c as useCartStore, r as reactExports, b as PLACEHOLDER_IMG, d as useAuthStore, f as ue, j as jsxRuntimeExports, P as Package, a as Button, L as Link, m as motion, B as Badge, e as ShoppingCart, A as AnimatePresence, C as ChevronRight, o as cn } from "./index-C-7wVi_8.js";
import { S as Separator } from "./separator-DmtfJ-PH.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { C as ChevronLeft } from "./chevron-left-DOSs2P8h.js";
import { C as CircleCheck } from "./circle-check-B7pU_2LF.js";
import { Z as Zap } from "./zap-DftH-EAd.js";
import { T as TrendingDown } from "./trending-down-VJbieDCK.js";
import { T as TriangleAlert } from "./triangle-alert-C4e4kkgc.js";
function getImageUrls(pw) {
  const pwAny = pw;
  const urls = pwAny.product.imageUrls;
  if (urls && urls.length > 0) return urls;
  return [PLACEHOLDER_IMG];
}
function calcBulkPrice(qty, tiers, basePrice) {
  const sorted = [...tiers].sort((a, b) => b.minKg - a.minKg);
  const match = sorted.find((t) => qty >= t.minKg);
  return match ? match.pricePerKg : basePrice;
}
function calcSavingsPct(base, tier) {
  if (base === 0) return 0;
  return Math.round((base - tier) / base * 100);
}
function ImageGallery({ images }) {
  const [active, setActive] = reactExports.useState(0);
  function prev() {
    setActive((a) => a === 0 ? images.length - 1 : a - 1);
  }
  function next() {
    setActive((a) => a === images.length - 1 ? 0 : a + 1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", "data-ocid": "product.gallery", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden rounded-2xl bg-muted aspect-square", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.img,
        {
          src: images[active],
          alt: "Product",
          className: "w-full h-full object-cover",
          onError: (e) => {
            e.currentTarget.src = PLACEHOLDER_IMG;
            e.currentTarget.onerror = null;
          },
          initial: { opacity: 0, scale: 1.04 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.3 }
        },
        active
      ) }),
      images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: prev,
            "aria-label": "Previous image",
            className: "absolute left-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth",
            "data-ocid": "product.gallery_prev",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: next,
            "aria-label": "Next image",
            className: "absolute right-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth",
            "data-ocid": "product.gallery_next",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "size-4" })
          }
        )
      ] })
    ] }),
    images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: images.map((url, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setActive(i),
        "aria-label": `View image ${i + 1}`,
        "data-ocid": `product.thumbnail.${i + 1}`,
        className: cn(
          "flex-shrink-0 size-16 rounded-lg overflow-hidden border-2 transition-smooth",
          i === active ? "border-primary" : "border-border hover:border-primary/50"
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: url,
            alt: "",
            className: "w-full h-full object-cover",
            onError: (e) => {
              e.currentTarget.src = PLACEHOLDER_IMG;
              e.currentTarget.onerror = null;
            }
          }
        )
      },
      i
    )) })
  ] });
}
function SpecsTable({ pw }) {
  const { specs } = pw.product;
  const rows = [
    { label: "Diameter", value: specs.diameter },
    { label: "Material", value: specs.material },
    { label: "Tensile Strength", value: specs.tensileStrength },
    { label: "Color", value: specs.color },
    { label: "Surface Finish", value: specs.surfaceFinish }
  ].filter((r) => r.value);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border overflow-hidden",
      "data-ocid": "product.specs_table",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/50 px-4 py-2.5 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono uppercase tracking-widest text-muted-foreground", children: "Technical Specifications" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: rows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-44 text-xs font-mono text-muted-foreground uppercase tracking-wide shrink-0", children: row.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-medium text-foreground text-sm", children: row.value })
        ] }, row.label)) })
      ]
    }
  );
}
function BulkPricingTable({
  tiers,
  basePrice
}) {
  var _a;
  if (tiers.length === 0) return null;
  const sorted = [...tiers].sort((a, b) => a.minKg - b.minKg);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border overflow-hidden",
      "data-ocid": "product.bulk_pricing_table",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/10 border-b border-border px-4 py-2.5 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "size-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono uppercase tracking-widest text-primary", children: "Bulk Pricing Tiers" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-mono text-muted-foreground", children: "QUANTITY" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-mono text-muted-foreground", children: "PRICE/KG" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-mono text-muted-foreground", children: "SAVINGS" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { className: "divide-y divide-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-foreground", children: [
                "< ",
                ((_a = sorted[0]) == null ? void 0 : _a.minKg) ?? "—",
                " kg"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-right text-foreground", children: [
                "₹",
                basePrice.toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "—" }) })
            ] }),
            sorted.map((tier, i) => {
              var _a2;
              const pct = calcSavingsPct(basePrice, tier.pricePerKg);
              const nextMin = (_a2 = sorted[i + 1]) == null ? void 0 : _a2.minKg;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "hover:bg-primary/5 transition-colors",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-foreground", children: [
                      tier.minKg,
                      " kg",
                      nextMin ? ` – ${nextMin - 0.1} kg` : "+"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-right text-primary font-medium", children: [
                      "₹",
                      tier.pricePerKg.toLocaleString("en-IN")
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: pct > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary/20 text-primary border-primary/30 text-xs font-mono", children: [
                      pct,
                      "% off"
                    ] }) })
                  ]
                },
                tier.id.toString()
              );
            })
          ] })
        ] })
      ]
    }
  );
}
function PricingCalculator({
  pw,
  qty,
  setQty
}) {
  const { tiers, product } = pw;
  const effectivePrice = calcBulkPrice(qty, tiers, product.pricePerKg);
  const isBulk = effectivePrice < product.pricePerKg;
  const total = qty * effectivePrice;
  const savings = qty * (product.pricePerKg - effectivePrice);
  const overStock = qty > product.stockKg && product.stockKg > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card p-5 flex flex-col gap-4",
      "data-ocid": "product.pricing_calculator",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "qty-input",
              className: "text-sm font-display font-semibold text-foreground",
              children: "Quantity (kg)"
            }
          ),
          product.stockKg > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground", children: [
            product.stockKg.toFixed(0),
            " kg in stock"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setQty(Math.max(0.1, +(qty - 1).toFixed(1))),
              className: "size-9 rounded-lg border border-border bg-muted flex items-center justify-center hover:bg-primary/20 hover:border-primary/40 transition-smooth text-foreground font-bold",
              "aria-label": "Decrease quantity",
              "data-ocid": "product.qty_decrease",
              children: "−"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "qty-input",
              type: "number",
              min: 0.1,
              step: 0.1,
              value: qty,
              onChange: (e) => {
                const v = Number.parseFloat(e.target.value);
                if (!Number.isNaN(v) && v >= 0.1) setQty(+v.toFixed(1));
              },
              className: "flex-1 h-9 rounded-lg border border-input bg-background px-3 text-center font-mono text-foreground focus:ring-2 focus:ring-ring focus:outline-none",
              "data-ocid": "product.qty_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setQty(+(qty + 1).toFixed(1)),
              className: "size-9 rounded-lg border border-border bg-muted flex items-center justify-center hover:bg-primary/20 hover:border-primary/40 transition-smooth text-foreground font-bold",
              "aria-label": "Increase quantity",
              "data-ocid": "product.qty_increase",
              children: "+"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isBulk && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -8 },
            className: "flex items-start gap-2.5 rounded-lg bg-primary/10 border border-primary/30 px-3.5 py-3",
            "data-ocid": "product.bulk_applied_notification",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-4 text-primary shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary", children: "Bulk Pricing Applied!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                  "Price dropped from ₹",
                  product.pricePerKg.toLocaleString("en-IN"),
                  "/kg to",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-mono font-bold", children: [
                    "₹",
                    effectivePrice.toLocaleString("en-IN"),
                    "/kg"
                  ] })
                ] })
              ] })
            ]
          },
          "bulk-notif"
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: overStock && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -8 },
            className: "flex items-center gap-2.5 rounded-lg bg-destructive/10 border border-destructive/30 px-3.5 py-3",
            "data-ocid": "product.stock_warning",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "size-4 text-destructive shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-destructive", children: [
                "Only ",
                product.stockKg.toFixed(0),
                " kg available. Please reduce quantity."
              ] })
            ]
          },
          "stock-warn"
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 border border-border px-4 py-3 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-mono", children: [
              qty,
              " kg × ₹",
              effectivePrice.toLocaleString("en-IN"),
              "/kg"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-primary", children: [
              "₹",
              total.toLocaleString("en-IN", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
              })
            ] })
          ] }),
          isBulk && savings > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "You save" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-mono", children: [
              "₹",
              savings.toLocaleString("en-IN", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
              })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function RelatedProducts({
  pw,
  currentId
}) {
  if (!pw || pw.length === 0) return null;
  const related = pw.filter((p) => p.product.id.toString() !== currentId).slice(0, 3);
  if (related.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-16", "data-ocid": "product.related_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-10" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-6", children: "Related Products" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6", children: related.map((rp, i) => {
      var _a;
      const rpAny = rp;
      const imgUrl = ((_a = rpAny.product.imageUrls) == null ? void 0 : _a[0]) ?? PLACEHOLDER_IMG;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/products/$productId",
          params: { productId: rp.product.id.toString() },
          "data-ocid": `product.related_item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              className: "group rounded-xl border border-border overflow-hidden bg-card hover:border-primary/50 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-36 overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: imgUrl,
                    alt: rp.product.name,
                    className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
                    onError: (e) => {
                      e.currentTarget.src = PLACEHOLDER_IMG;
                      e.currentTarget.onerror = null;
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2", children: rp.product.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-primary text-sm mt-1", children: [
                    "₹",
                    rp.product.pricePerKg.toLocaleString("en-IN"),
                    "/kg"
                  ] })
                ] })
              ]
            }
          )
        },
        rp.product.id.toString()
      );
    }) })
  ] });
}
function ProductDetailPage() {
  const { productId } = useParams({ strict: false });
  const navigate = useNavigate();
  const productIdBig = BigInt(productId);
  const { data: pw, isLoading, isError } = useProduct(productIdBig);
  const { data: allProducts } = useProducts();
  const { addItem } = useCartStore();
  const [qty, setQty] = reactExports.useState(1);
  const images = pw ? getImageUrls(pw) : [PLACEHOLDER_IMG];
  const isInStock = pw ? pw.product.stockKg > 0 : false;
  const effectivePrice = pw ? calcBulkPrice(qty, pw.tiers, pw.product.pricePerKg) : 0;
  const { user, openLoginModal } = useAuthStore();
  const handleAddToCart = reactExports.useCallback(() => {
    if (!pw) return;
    if (!user) {
      openLoginModal(`/products/${productId}`);
      return;
    }
    if (qty > pw.product.stockKg && pw.product.stockKg > 0) {
      ue.error(`Only ${pw.product.stockKg.toFixed(0)} kg available`);
      return;
    }
    const cartItem = {
      productId: pw.product.id.toString(),
      productName: pw.product.name,
      pricePerKg: effectivePrice,
      quantityKg: qty,
      imageUrl: images[0],
      specs: {
        diameter: pw.product.specs.diameter,
        color: pw.product.specs.color,
        tensileStrength: pw.product.specs.tensileStrength,
        material: pw.product.specs.material,
        surfaceFinish: pw.product.specs.surfaceFinish
      }
    };
    addItem(cartItem);
    ue.success(`${pw.product.name} (${qty} kg) added to cart`);
  }, [
    pw,
    qty,
    effectivePrice,
    images,
    addItem,
    user,
    openLoginModal,
    productId
  ]);
  const handleBuyNow = reactExports.useCallback(() => {
    if (!pw) return;
    if (!user) {
      openLoginModal("/checkout");
      return;
    }
    if (qty > pw.product.stockKg && pw.product.stockKg > 0) {
      ue.error(`Only ${pw.product.stockKg.toFixed(0)} kg available`);
      return;
    }
    const cartItem = {
      productId: pw.product.id.toString(),
      productName: pw.product.name,
      pricePerKg: effectivePrice,
      quantityKg: qty,
      imageUrl: images[0],
      specs: {
        diameter: pw.product.specs.diameter,
        color: pw.product.specs.color,
        tensileStrength: pw.product.specs.tensileStrength,
        material: pw.product.specs.material,
        surfaceFinish: pw.product.specs.surfaceFinish
      }
    };
    addItem(cartItem);
    navigate({ to: "/checkout" });
  }, [
    pw,
    qty,
    effectivePrice,
    images,
    addItem,
    navigate,
    user,
    openLoginModal
  ]);
  if (!isLoading && (isError || !pw && !isLoading)) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-screen flex flex-col items-center justify-center gap-6 bg-background",
        "data-ocid": "product.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "size-16 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Product not found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "This product may have been removed or is no longer available." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", "data-ocid": "product.back_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: "Back to Products" }) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        className: "flex items-center gap-2 mb-8 text-sm",
        "aria-label": "Breadcrumb",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/products",
              className: "text-muted-foreground hover:text-primary transition-colors flex items-center gap-1",
              "data-ocid": "product.breadcrumb_products_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "size-4" }),
                "Products"
              ]
            }
          ),
          pw && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-xs", children: pw.product.name })
          ] })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 lg:grid-cols-2 gap-12",
        "data-ocid": "product.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-2xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "size-16 rounded-lg" }, i)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
          ] })
        ]
      }
    ),
    !isLoading && pw && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.5 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImageGallery, { images })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.5, delay: 0.1 },
          className: "flex flex-col gap-6",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "font-mono text-xs border-primary/40 text-primary",
                    children: pw.product.specs.material
                  }
                ),
                isInStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    className: "bg-primary/15 text-primary border-primary/30 font-mono text-xs",
                    "data-ocid": "product.in_stock_badge",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "size-3 mr-1" }),
                      "In Stock"
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "destructive",
                    className: "font-mono text-xs",
                    "data-ocid": "product.out_of_stock_badge",
                    children: "Out of Stock"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl md:text-4xl text-foreground leading-tight", children: pw.product.name }),
              pw.product.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 leading-relaxed", children: pw.product.description })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-4xl text-primary", children: [
                "₹",
                pw.product.pricePerKg.toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-mono", children: "/kg" }),
              pw.tiers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-2", children: "(bulk discounts available)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SpecsTable, { pw }),
            pw.tiers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              BulkPricingTable,
              {
                tiers: pw.tiers,
                basePrice: pw.product.pricePerKg
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(PricingCalculator, { pw, qty, setQty }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleAddToCart,
                  disabled: !isInStock || qty > pw.product.stockKg,
                  className: "flex-1 h-12 text-base font-display font-semibold",
                  "data-ocid": "product.add_to_cart_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "size-5" }),
                    "Add to Cart"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleBuyNow,
                  disabled: !isInStock || qty > pw.product.stockKg,
                  variant: "outline",
                  className: "flex-1 h-12 text-base font-display font-semibold border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth",
                  "data-ocid": "product.buy_now_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "size-5" }),
                    "Buy Now"
                  ]
                }
              )
            ] }),
            !isInStock && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm text-destructive text-center",
                "data-ocid": "product.out_of_stock_message",
                children: "This product is currently out of stock. Contact us for restock inquiries."
              }
            )
          ]
        }
      )
    ] }),
    !isLoading && pw && /* @__PURE__ */ jsxRuntimeExports.jsx(RelatedProducts, { pw: allProducts, currentId: productId })
  ] }) });
}
export {
  ProductDetailPage as default
};
