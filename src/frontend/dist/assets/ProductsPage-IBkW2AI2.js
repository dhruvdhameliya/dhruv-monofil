import { g as createLucideIcon, h as useProducts, r as reactExports, j as jsxRuntimeExports, m as motion, I as Input, i as CircleAlert, P as Package, a as Button, c as useCartStore, d as useAuthStore, b as PLACEHOLDER_IMG, B as Badge, e as ShoppingCart, L as Link, f as ue } from "./index-C-7wVi_8.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-xZJAhW-a.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { S as Search } from "./search-YIqTCU1u.js";
import { F as Funnel } from "./funnel-DJZajQIY.js";
import { E as Eye } from "./eye-CvnTxg6q.js";
import "./index-rWlPRj6d.js";
import "./index-CdeLMxU0.js";
import "./check-Daa3uZlr.js";
import "./chevron-up-CqG2Slpd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode);
function getLowestBulkTier(pw) {
  if (!pw.tiers.length) return null;
  return Math.min(...pw.tiers.map((t) => t.minKg));
}
function getProductImageUrl(pw) {
  var _a;
  const pwAny = pw;
  return ((_a = pwAny.product.imageUrls) == null ? void 0 : _a[0]) ?? PLACEHOLDER_IMG;
}
function ProductCard({ pw, index }) {
  const { product, tiers } = pw;
  const { addItem } = useCartStore();
  const { user } = useAuthStore();
  const openLoginModal = useAuthStore((s) => s.openLoginModal);
  const lowestBulkKg = getLowestBulkTier(pw);
  const imageUrl = getProductImageUrl(pw);
  const isInStock = product.stockKg > 0;
  function handleAddToCart() {
    if (!user) {
      openLoginModal("/products");
      return;
    }
    const cartItem = {
      productId: product.id.toString(),
      productName: product.name,
      pricePerKg: product.pricePerKg,
      quantityKg: 1,
      imageUrl,
      specs: {
        diameter: product.specs.diameter,
        color: product.specs.color,
        tensileStrength: product.specs.tensileStrength,
        material: product.specs.material,
        surfaceFinish: product.specs.surfaceFinish
      }
    };
    addItem(cartItem);
    ue.success(`${product.name} added to cart`);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.07 },
      "data-ocid": `product.item.${index + 1}`,
      className: "group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/60 transition-smooth hover:shadow-[0_0_24px_oklch(0.72_0.17_70_/_0.15)]",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-52 overflow-hidden bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imageUrl,
              alt: product.name,
              className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
              onError: (e) => {
                e.currentTarget.src = PLACEHOLDER_IMG;
                e.currentTarget.onerror = null;
              }
            }
          ),
          !isInStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/70 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "destructive",
              className: "text-xs font-mono px-3 py-1",
              children: "OUT OF STOCK"
            }
          ) }),
          isInStock && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "absolute top-3 right-3 bg-primary/90 text-primary-foreground text-xs font-mono", children: [
            product.stockKg.toFixed(0),
            " kg available"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-5 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg leading-tight group-hover:text-primary transition-colors", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-mono bg-muted text-muted-foreground px-2 py-1 rounded", children: [
              "⌀ ",
              product.specs.diameter
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 text-xs font-mono bg-muted text-muted-foreground px-2 py-1 rounded", children: product.specs.material }),
            product.specs.tensileStrength && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 text-xs font-mono bg-muted text-muted-foreground px-2 py-1 rounded", children: product.specs.tensileStrength })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-2xl text-primary", children: [
                "₹",
                product.pricePerKg.toLocaleString("en-IN")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm font-mono", children: "/kg" })
            ] }),
            lowestBulkKg !== null && tiers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "Bulk discounts from ",
              lowestBulkKg,
              " kg"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleAddToCart,
                disabled: !isInStock,
                className: "flex-1 h-9 text-sm",
                "data-ocid": `product.add_to_cart_button.${index + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "size-4" }),
                  "Add to Cart"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                variant: "outline",
                size: "icon",
                className: "h-9 w-9 shrink-0",
                "data-ocid": `product.view_details_button.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/products/$productId",
                    params: { productId: product.id.toString() },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "size-4" })
                  }
                )
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function ProductCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col bg-card border border-border rounded-xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 flex-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-9" })
      ] })
    ] })
  ] });
}
function ProductsPage() {
  const { data: products, isLoading, isError } = useProducts();
  const [search, setSearch] = reactExports.useState("");
  const [material, setMaterial] = reactExports.useState("all");
  const materials = reactExports.useMemo(() => {
    if (!products) return [];
    const set = new Set(
      products.map((p) => p.product.specs.material).filter(Boolean)
    );
    return Array.from(set);
  }, [products]);
  const filtered = reactExports.useMemo(() => {
    if (!products) return [];
    return products.filter((pw) => pw.product.isActive).filter((pw) => {
      const name = pw.product.name.toLowerCase();
      const q = search.toLowerCase();
      return name.includes(q);
    }).filter((pw) => {
      if (material === "all") return true;
      return pw.product.specs.material === material;
    });
  }, [products, search, material]);
  const displayProducts = filtered.length === 0 && !isLoading && !search && material === "all" ? [] : filtered;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative py-20 px-4 overflow-hidden",
        style: {
          backgroundImage: "linear-gradient(135deg, oklch(0.14 0.015 50) 0%, oklch(0.18 0.018 50) 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-5",
              style: {
                backgroundImage: "url('/assets/generated/monofilament-products-hero.dim_1200x600.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative max-w-7xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 mb-4 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "size-3.5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-primary uppercase tracking-widest", children: "Product Catalog" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-4xl md:text-5xl text-foreground mb-4", children: "Our Products" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-2xl mx-auto", children: "Premium monofilament engineered for precision. Every grade, diameter, and tensile rating crafted for industrial and commercial applications." })
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "sticky top-0 z-20 bg-card/95 backdrop-blur border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row gap-3 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search by product name…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 bg-background font-body",
            "data-ocid": "products.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 w-full sm:w-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: material, onValueChange: setMaterial, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          SelectTrigger,
          {
            className: "w-full sm:w-44 bg-background",
            "data-ocid": "products.material_filter",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "size-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Material" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Materials" }),
          materials.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: m, children: m }, m)),
          materials.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "nylon", children: "Nylon" })
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-4 py-10", children: [
      !isLoading && !isError && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono text-muted-foreground mb-6", children: [
        displayProducts.length,
        " product",
        displayProducts.length !== 1 ? "s" : "",
        " found"
      ] }),
      isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-24 gap-4 text-center",
          "data-ocid": "products.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "size-12 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-display font-semibold text-lg", children: "Failed to load products" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Please refresh the page or contact support." })
          ]
        }
      ),
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "products.loading_state",
          children: Array.from({ length: 6 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
            /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, {}, i)
          ))
        }
      ),
      !isLoading && !isError && displayProducts.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "flex flex-col items-center justify-center py-28 gap-5 text-center",
          "data-ocid": "products.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "size-8 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xl text-foreground mb-2", children: search || material !== "all" ? "No matching products" : "No products yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: search || material !== "all" ? "Try adjusting your filters or search term." : "Our catalog is being updated. Check back soon or contact us for bulk inquiries." })
            ] }),
            (search || material !== "all") && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => {
                  setSearch("");
                  setMaterial("all");
                },
                "data-ocid": "products.clear_filters_button",
                children: "Clear filters"
              }
            )
          ]
        }
      ),
      !isLoading && !isError && displayProducts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "products.list",
          children: displayProducts.map((pw, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { pw, index: i }, pw.product.id.toString()))
        }
      )
    ] })
  ] });
}
export {
  ProductsPage as default
};
