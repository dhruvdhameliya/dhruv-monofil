import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { PLACEHOLDER_IMG } from "@/hooks/useProducts";
import { useProducts } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import type { CartItem, ProductWithTiers } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  ChevronRight,
  Clock,
  Eye,
  Factory,
  Globe,
  Package,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

const STATS = [
  { icon: Factory, label: "500+ Tons", sub: "Produced Monthly" },
  { icon: Clock, label: "15+ Years", sub: "Excellence" },
  { icon: Globe, label: "50+ Partners", sub: "Industry Leaders" },
  { icon: Award, label: "ISO 9001", sub: "Certified" },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "ISO 9001 Certified",
    desc: "Every spool meets international quality benchmarks with rigorous testing.",
  },
  {
    icon: Zap,
    title: "Precision Engineered",
    desc: "Diameter tolerances of ±0.001mm — consistency you can count on.",
  },
  {
    icon: Package,
    title: "Bulk Ready",
    desc: "Volume pricing tiers from 50kg to multi-ton orders for enterprises.",
  },
  {
    icon: TrendingUp,
    title: "Industry Leader",
    desc: "Trusted by fisheries, agriculture, and industrial sectors since 2008.",
  },
];

function ProductCard({ pwt, index }: { pwt: ProductWithTiers; index: number }) {
  const { addItem } = useCartStore();
  useAuthStore();
  const { product, tiers } = pwt;

  const productWithUrls = pwt as typeof pwt & {
    product: typeof pwt.product & { imageUrls?: string[] };
  };
  const imageUrl = productWithUrls.product.imageUrls?.[0] || PLACEHOLDER_IMG;
  const minBulkTier =
    tiers.length > 0
      ? tiers.reduce((a, b) => (a.minKg < b.minKg ? a : b))
      : null;

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      productId: product.id.toString(),
      productName: product.name,
      pricePerKg: product.pricePerKg,
      quantityKg: 1,
      imageUrl,
      specs: product.specs,
    };
    addItem(cartItem);
    toast.success(`${product.name} added to cart`);
  };

  if (!product.isActive || product.stockKg <= 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg transition-smooth"
      data-ocid={`featured_products.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-muted/30">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER_IMG;
            e.currentTarget.onerror = null;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {minBulkTier && (
          <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground text-[10px] font-bold border-0">
            Bulk from {minBulkTier.minKg}kg
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="font-display font-semibold text-foreground text-base leading-tight mb-1 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Specs chips */}
        <div className="flex flex-wrap gap-1.5">
          {product.specs.diameter && (
            <span className="text-[10px] font-mono bg-muted text-muted-foreground px-2 py-0.5 rounded border border-border">
              Ø {product.specs.diameter}
            </span>
          )}
          {product.specs.material && (
            <span className="text-[10px] font-mono bg-muted text-muted-foreground px-2 py-0.5 rounded border border-border">
              {product.specs.material}
            </span>
          )}
          {product.specs.color && (
            <span className="text-[10px] font-mono bg-muted text-muted-foreground px-2 py-0.5 rounded border border-border">
              {product.specs.color}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xl font-display font-black text-primary">
              ₹{product.pricePerKg.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground ml-1">/kg</span>
          </div>
          <span className="text-xs text-muted-foreground">
            {product.stockKg}kg in stock
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Button
            type="button"
            size="sm"
            className="flex-1 bg-primary text-primary-foreground font-semibold text-xs"
            onClick={handleAddToCart}
            data-ocid={`featured_products.add_to_cart_button.${index + 1}`}
          >
            <ShoppingCart className="h-3 w-3 mr-1" />
            Add to Cart
          </Button>
          <Link
            to="/products/$productId"
            params={{ productId: product.id.toString() }}
          >
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="text-xs border-border hover:border-primary/60"
              data-ocid={`featured_products.view_button.${index + 1}`}
            >
              <Eye className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const { data: products, isLoading } = useProducts();
  const featured =
    products?.filter((p) => p.product.isActive).slice(0, 4) ?? [];

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.015 50) 0%, oklch(0.10 0.01 50) 50%, oklch(0.08 0.005 50) 100%)",
        }}
        data-ocid="hero.section"
      >
        {/* BG image */}
        <img
          src="/assets/generated/monofilament-hero.dim_1400x700.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        {/* Geometric grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.72 0.17 70) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 70) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Radial gold glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 50%, oklch(0.72 0.17 70 / 0.07) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 container max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              className="mb-6 border border-primary/30 bg-primary/10 text-primary px-4 py-1.5 text-xs tracking-widest uppercase font-mono"
              variant="outline"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Precision Manufacturing Since 2008
            </Badge>
          </motion.div>

          <motion.h1
            className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            DHRUV <span style={{ color: "oklch(0.72 0.17 70)" }}>MONOFIL</span>
            <br />
            <span className="text-3xl md:text-4xl lg:text-5xl font-medium text-white/60 tracking-wide">
              BY BRAHMANI CREATION
            </span>
          </motion.h1>

          <motion.p
            className="text-base md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed font-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Premium Monofilament Solutions — Precision Engineered for Industry.
            Trusted by manufacturers across fisheries, agriculture, and
            industrial sectors.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/products">
              <Button
                type="button"
                size="lg"
                className="bg-primary text-primary-foreground font-bold text-base px-8 h-12 shadow-lg hover:bg-primary/90 group transition-smooth"
                data-ocid="hero.shop_products_button"
              >
                Shop Products
                <ChevronRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/bulk-order">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="border-white/20 text-white bg-white/5 hover:bg-white/10 hover:border-white/40 font-semibold text-base px-8 h-12 backdrop-blur-sm transition-smooth"
                data-ocid="hero.bulk_quote_button"
              >
                Request Bulk Quote
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ── Stats Bar ───────────────────────────────────────────────────── */}
      <section
        className="bg-card border-y border-border py-8"
        data-ocid="stats.section"
      >
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex items-center gap-4"
              >
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 flex-shrink-0">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-display font-black text-xl text-foreground leading-tight">
                    {stat.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.sub}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="featured_products.section"
      >
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="flex items-end justify-between mb-10"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
                Our Products
              </p>
              <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
                Featured Products
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-1 text-sm text-primary hover:underline font-medium"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border overflow-hidden"
                >
                  <Skeleton className="h-48 w-full" />
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-8 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div
              className="text-center py-16 rounded-xl border border-dashed border-border"
              data-ocid="featured_products.empty_state"
            >
              <Package className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground">Products coming soon</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((pwt, i) => (
                <ProductCard
                  key={pwt.product.id.toString()}
                  pwt={pwt}
                  index={i}
                />
              ))}
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link to="/products">
              <Button type="button" variant="outline" className="gap-2">
                View All Products <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────────────── */}
      <section className="py-20 bg-muted/30" data-ocid="features.section">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-mono text-primary tracking-widest uppercase mb-2">
              Why Choose Us
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
              Engineered for Excellence
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-md transition-smooth"
              >
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit mb-4">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bulk Order CTA ───────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.12 0.015 50) 0%, oklch(0.16 0.02 60) 100%)",
        }}
        data-ocid="bulk_cta.section"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.72 0.17 70) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.17 70) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 container max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              className="mb-6 border border-primary/40 bg-primary/15 text-primary px-4 py-1.5 text-xs tracking-widest uppercase font-mono"
              variant="outline"
            >
              B2B Pricing
            </Badge>
            <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4 leading-tight">
              Need Bulk Quantities?
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Enterprise pricing, dedicated account managers, and flexible
              delivery schedules for orders from 50kg upward. Get a custom quote
              within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/bulk-order">
                <Button
                  type="button"
                  size="lg"
                  className="bg-primary text-primary-foreground font-bold px-8 h-12 hover:bg-primary/90 transition-smooth"
                  data-ocid="bulk_cta.request_quote_button"
                >
                  Request a Quote <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="mailto:dhruvmonofil@gmail.com">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white bg-transparent hover:bg-white/10 px-8 h-12 transition-smooth"
                >
                  Email Us Directly
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── About Preview ────────────────────────────────────────────────── */}
      <section
        className="py-20 bg-background"
        data-ocid="about_preview.section"
      >
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xs font-mono text-primary tracking-widest uppercase mb-3">
                Our Story
              </p>
              <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-5 leading-tight">
                India&apos;s Trusted Monofilament Manufacturer
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded in Surat, Gujarat in 2008, Dhruv Monofil by Brahmani
                Creation has grown from a regional supplier into one of
                India&apos;s leading monofilament manufacturers, trusted by 50+
                industry partners across fisheries, agriculture, and industrial
                applications.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our ISO 9001 certified facility processes 500+ metric tons
                monthly with uncompromising quality control at every stage of
                production.
              </p>
              <Link to="/about">
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2 border-border hover:border-primary/60 hover:text-primary transition-smooth"
                  data-ocid="about_preview.learn_more_button"
                >
                  Learn Our Story <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="/assets/generated/about-manufacturing.dim_800x500.jpg"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER_IMG;
                  e.currentTarget.onerror = null;
                }}
                alt="Dhruv Monofil Manufacturing Facility"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent" />
              {/* Floating badge */}
              <div
                className="absolute bottom-4 left-4 rounded-lg px-4 py-3 backdrop-blur-md border border-white/10"
                style={{ background: "oklch(0.12 0.015 50 / 0.85)" }}
              >
                <div className="font-display font-black text-2xl text-primary">
                  500+
                </div>
                <div className="text-xs text-white/70">Tons / Month</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
