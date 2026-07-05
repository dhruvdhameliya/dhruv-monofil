import { u as useProducts, j as jsxRuntimeExports, m as motion, B as Badge, L as Link, a as Button, C as ChevronRight, P as Package, S as ShieldCheck, b as PLACEHOLDER_IMG, c as useCartStore, d as useAuthStore, e as ShoppingCart, f as ue } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { F as Factory, G as Globe } from "./globe-BgiiCSxG.js";
import { C as Clock } from "./clock-B37GVtgD.js";
import { A as Award } from "./award-CSbbk4DT.js";
import { A as ArrowRight } from "./arrow-right-CB-QOe0Q.js";
import { Z as Zap } from "./zap-DftH-EAd.js";
import { T as TrendingUp } from "./trending-up-Cm5Hx6UH.js";
import { E as Eye } from "./eye-CvnTxg6q.js";
const STATS = [
  { icon: Factory, label: "500+ Tons", sub: "Produced Monthly" },
  { icon: Clock, label: "15+ Years", sub: "Excellence" },
  { icon: Globe, label: "50+ Partners", sub: "Industry Leaders" },
  { icon: Award, label: "ISO 9001", sub: "Certified" }
];
const FEATURES = [
  {
    icon: ShieldCheck,
    title: "ISO 9001 Certified",
    desc: "Every spool meets international quality benchmarks with rigorous testing."
  },
  {
    icon: Zap,
    title: "Precision Engineered",
    desc: "Diameter tolerances of ±0.001mm — consistency you can count on."
  },
  {
    icon: Package,
    title: "Bulk Ready",
    desc: "Volume pricing tiers from 50kg to multi-ton orders for enterprises."
  },
  {
    icon: TrendingUp,
    title: "Industry Leader",
    desc: "Trusted by fisheries, agriculture, and industrial sectors since 2008."
  }
];
function ProductCard({ pwt, index }) {
  var _a;
  const { addItem } = useCartStore();
  useAuthStore();
  const { product, tiers } = pwt;
  const productWithUrls = pwt;
  const imageUrl = ((_a = productWithUrls.product.imageUrls) == null ? void 0 : _a[0]) || PLACEHOLDER_IMG;
  const minBulkTier = tiers.length > 0 ? tiers.reduce((a, b) => a.minKg < b.minKg ? a : b) : null;
  const handleAddToCart = () => {
    const cartItem = {
      productId: product.id.toString(),
      productName: product.name,
      pricePerKg: product.pricePerKg,
      quantityKg: 1,
      imageUrl,
      specs: product.specs
    };
    addItem(cartItem);
    ue.success(`${product.name} added to cart`);
  };
  if (!product.isActive || product.stockKg <= 0) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.1, duration: 0.5 },
      className: "group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg transition-smooth",
      "data-ocid": `featured_products.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 overflow-hidden bg-muted/30", children: [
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" }),
          minBulkTier && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "absolute top-3 left-3 bg-primary/90 text-primary-foreground text-[10px] font-bold border-0", children: [
            "Bulk from ",
            minBulkTier.minKg,
            "kg"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-tight mb-1 line-clamp-2", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: product.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            product.specs.diameter && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-mono bg-muted text-muted-foreground px-2 py-0.5 rounded border border-border", children: [
              "Ø ",
              product.specs.diameter
            ] }),
            product.specs.material && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono bg-muted text-muted-foreground px-2 py-0.5 rounded border border-border", children: product.specs.material }),
            product.specs.color && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono bg-muted text-muted-foreground px-2 py-0.5 rounded border border-border", children: product.specs.color })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl font-display font-black text-primary", children: [
                "₹",
                product.pricePerKg.toFixed(2)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-1", children: "/kg" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              product.stockKg,
              "kg in stock"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                className: "flex-1 bg-primary text-primary-foreground font-semibold text-xs",
                onClick: handleAddToCart,
                "data-ocid": `featured_products.add_to_cart_button.${index + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-3 w-3 mr-1" }),
                  "Add to Cart"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products/$productId",
                params: { productId: product.id.toString() },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    className: "text-xs border-border hover:border-primary/60",
                    "data-ocid": `featured_products.view_button.${index + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3 w-3" })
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
function HomePage() {
  const { data: products, isLoading } = useProducts();
  const featured = (products == null ? void 0 : products.filter((p) => p.product.isActive).slice(0, 4)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[92vh] flex items-center justify-center overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.12 0.015 50) 0%, oklch(0.10 0.01 50) 50%, oklch(0.08 0.005 50) 100%)"
        },
        "data-ocid": "hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/monofilament-hero.dim_1400x700.jpg",
              alt: "",
              className: "absolute inset-0 w-full h-full object-cover opacity-20",
              onError: (e) => {
                e.currentTarget.style.display = "none";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-[0.04]",
              style: {
                backgroundImage: "linear-gradient(oklch(0.72 0.17 70) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 70) 1px, transparent 1px)",
                backgroundSize: "80px 80px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "radial-gradient(ellipse 80% 50% at 50% 50%, oklch(0.72 0.17 70 / 0.07) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 container max-w-6xl mx-auto px-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: -20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    className: "mb-6 border border-primary/30 bg-primary/10 text-primary px-4 py-1.5 text-xs tracking-widest uppercase font-mono",
                    variant: "outline",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" }),
                      "Precision Manufacturing Since 2008"
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                className: "font-display font-black text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] tracking-tight mb-6",
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay: 0.1 },
                children: [
                  "DHRUV ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.72 0.17 70)" }, children: "MONOFIL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl md:text-4xl lg:text-5xl font-medium text-white/60 tracking-wide", children: "BY BRAHMANI CREATION" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                className: "text-base md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed font-body",
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.25 },
                children: "Premium Monofilament Solutions — Precision Engineered for Industry. Trusted by manufacturers across fisheries, agriculture, and industrial sectors."
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "flex flex-col sm:flex-row gap-4 justify-center",
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.4 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "lg",
                      className: "bg-primary text-primary-foreground font-bold text-base px-8 h-12 shadow-lg hover:bg-primary/90 group transition-smooth",
                      "data-ocid": "hero.shop_products_button",
                      children: [
                        "Shop Products",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/bulk-order", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "lg",
                      className: "border-white/20 text-white bg-white/5 hover:bg-white/10 hover:border-white/40 font-semibold text-base px-8 h-12 backdrop-blur-sm transition-smooth",
                      "data-ocid": "hero.bulk_quote_button",
                      children: "Request Bulk Quote"
                    }
                  ) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-y border-border py-8",
        "data-ocid": "stats.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-6xl mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.08, duration: 0.5 },
            className: "flex items-center gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-lg bg-primary/10 border border-primary/20 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { className: "h-5 w-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-black text-xl text-foreground leading-tight", children: stat.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: stat.sub })
              ] })
            ]
          },
          stat.label
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "featured_products.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-6xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "flex items-end justify-between mb-10",
              initial: { opacity: 0, x: -20 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-primary tracking-widest uppercase mb-2", children: "Our Products" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl md:text-4xl text-foreground", children: "Featured Products" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/products",
                    className: "hidden sm:flex items-center gap-1 text-sm text-primary hover:underline font-medium",
                    children: [
                      "View All ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                    ]
                  }
                )
              ]
            }
          ),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl border border-border overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" })
                ] })
              ]
            },
            i
          )) }) : featured.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-16 rounded-xl border border-dashed border-border",
              "data-ocid": "featured_products.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-12 w-12 text-muted-foreground/40 mx-auto mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Products coming soon" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: featured.map((pwt, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCard,
            {
              pwt,
              index: i
            },
            pwt.product.id.toString()
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", className: "gap-2", children: [
            "View All Products ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
          ] }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-muted/30", "data-ocid": "features.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "text-center mb-12",
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-primary tracking-widest uppercase mb-2", children: "Why Choose Us" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl md:text-4xl text-foreground", children: "Engineered for Excellence" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: FEATURES.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.5 },
          className: "bg-card rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-md transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground mb-2", children: f.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: f.desc })
          ]
        },
        f.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-24 relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.12 0.015 50) 0%, oklch(0.16 0.02 60) 100%)"
        },
        "data-ocid": "bulk_cta.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-[0.04]",
              style: {
                backgroundImage: "linear-gradient(oklch(0.72 0.17 70) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 70) 1px, transparent 1px)",
                backgroundSize: "60px 60px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 container max-w-3xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.95 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "mb-6 border border-primary/40 bg-primary/15 text-primary px-4 py-1.5 text-xs tracking-widest uppercase font-mono",
                    variant: "outline",
                    children: "B2B Pricing"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-4xl md:text-5xl text-white mb-4 leading-tight", children: "Need Bulk Quantities?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-lg mb-8 max-w-xl mx-auto leading-relaxed", children: "Enterprise pricing, dedicated account managers, and flexible delivery schedules for orders from 50kg upward. Get a custom quote within 24 hours." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/bulk-order", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "lg",
                      className: "bg-primary text-primary-foreground font-bold px-8 h-12 hover:bg-primary/90 transition-smooth",
                      "data-ocid": "bulk_cta.request_quote_button",
                      children: [
                        "Request a Quote ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:dhruvmonofil@gmail.com", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "lg",
                      className: "border-white/20 text-white bg-transparent hover:bg-white/10 px-8 h-12 transition-smooth",
                      children: "Email Us Directly"
                    }
                  ) })
                ] })
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 bg-background",
        "data-ocid": "about_preview.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-6xl mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -30 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-primary tracking-widest uppercase mb-3", children: "Our Story" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-3xl md:text-4xl text-foreground mb-5 leading-tight", children: "India's Trusted Monofilament Manufacturer" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-4", children: "Founded in Surat, Gujarat in 2008, Dhruv Monofil by Brahmani Creation has grown from a regional supplier into one of India's leading monofilament manufacturers, trusted by 50+ industry partners across fisheries, agriculture, and industrial applications." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-6", children: "Our ISO 9001 certified facility processes 500+ metric tons monthly with uncompromising quality control at every stage of production." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    className: "gap-2 border-border hover:border-primary/60 hover:text-primary transition-smooth",
                    "data-ocid": "about_preview.learn_more_button",
                    children: [
                      "Learn Our Story ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                    ]
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 30 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              className: "relative rounded-2xl overflow-hidden shadow-2xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/generated/about-manufacturing.dim_800x500.jpg",
                    onError: (e) => {
                      e.currentTarget.src = PLACEHOLDER_IMG;
                      e.currentTarget.onerror = null;
                    },
                    alt: "Dhruv Monofil Manufacturing Facility",
                    className: "w-full h-80 object-cover"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "absolute bottom-4 left-4 rounded-lg px-4 py-3 backdrop-blur-md border border-white/10",
                    style: { background: "oklch(0.12 0.015 50 / 0.85)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-black text-2xl text-primary", children: "500+" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-white/70", children: "Tons / Month" })
                    ]
                  }
                )
              ]
            }
          )
        ] }) })
      }
    )
  ] });
}
export {
  HomePage as default
};
