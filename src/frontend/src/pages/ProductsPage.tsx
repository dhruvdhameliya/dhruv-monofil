import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { PLACEHOLDER_IMG, useProducts } from "@/hooks/useProducts";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import type { CartItem, ProductWithTiers } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  Eye,
  Filter,
  Layers,
  Package,
  Search,
  ShoppingCart,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getLowestBulkTier(pw: ProductWithTiers): number | null {
  if (!pw.tiers.length) return null;
  return Math.min(...pw.tiers.map((t) => t.minKg));
}

function getProductImageUrl(pw: ProductWithTiers): string {
  const pwAny = pw as ProductWithTiers & {
    product: ProductWithTiers["product"] & { imageUrls?: string[] };
  };
  return pwAny.product.imageUrls?.[0] ?? PLACEHOLDER_IMG;
}

// ─── ProductCard ──────────────────────────────────────────────────────────────
function ProductCard({ pw, index }: { pw: ProductWithTiers; index: number }) {
  const { product, tiers } = pw;
  const { addItem } = useCartStore();
  const { user } = useAuthStore();
  const openLoginModal = useAuthStore((s) => s.openLoginModal);

  const lowestBulkKg = getLowestBulkTier(pw);
  const imageUrl = getProductImageUrl(pw);
  const isInStock = product.stockKg > 0;

  function handleAddToCart() {
    // If not signed in, open login modal inline — do not navigate away
    if (!user) {
      openLoginModal("/products");
      return;
    }
    const cartItem: CartItem = {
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
        surfaceFinish: product.specs.surfaceFinish,
      },
    };
    addItem(cartItem);
    toast.success(`${product.name} added to cart`);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      data-ocid={`product.item.${index + 1}`}
      className="group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-primary/60 transition-smooth hover:shadow-[0_0_24px_oklch(0.72_0.17_70_/_0.15)]"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER_IMG;
            e.currentTarget.onerror = null;
          }}
        />
        {!isInStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <Badge
              variant="destructive"
              className="text-xs font-mono px-3 py-1"
            >
              OUT OF STOCK
            </Badge>
          </div>
        )}
        {isInStock && (
          <Badge className="absolute top-3 right-3 bg-primary/90 text-primary-foreground text-xs font-mono">
            {product.stockKg.toFixed(0)} kg available
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-display font-bold text-foreground text-lg leading-tight group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Specs chips */}
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-mono bg-muted text-muted-foreground px-2 py-1 rounded">
            ⌀ {product.specs.diameter}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-mono bg-muted text-muted-foreground px-2 py-1 rounded">
            {product.specs.material}
          </span>
          {product.specs.tensileStrength && (
            <span className="inline-flex items-center gap-1 text-xs font-mono bg-muted text-muted-foreground px-2 py-1 rounded">
              {product.specs.tensileStrength}
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-1">
            <span className="font-display font-bold text-2xl text-primary">
              ₹{product.pricePerKg.toLocaleString("en-IN")}
            </span>
            <span className="text-muted-foreground text-sm font-mono">/kg</span>
          </div>
          {lowestBulkKg !== null && tiers.length > 0 && (
            <p className="text-xs text-muted-foreground mt-0.5">
              Bulk discounts from {lowestBulkKg} kg
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Button
            onClick={handleAddToCart}
            disabled={!isInStock}
            className="flex-1 h-9 text-sm"
            data-ocid={`product.add_to_cart_button.${index + 1}`}
          >
            <ShoppingCart className="size-4" />
            Add to Cart
          </Button>
          <Button
            asChild
            variant="outline"
            size="icon"
            className="h-9 w-9 shrink-0"
            data-ocid={`product.view_details_button.${index + 1}`}
          >
            <Link
              to="/products/$productId"
              params={{ productId: product.id.toString() }}
            >
              <Eye className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Skeleton card ────────────────────────────────────────────────────────────
function ProductCardSkeleton() {
  return (
    <div className="flex flex-col bg-card border border-border rounded-xl overflow-hidden">
      <Skeleton className="h-52 w-full" />
      <div className="p-5 flex flex-col gap-3">
        <Skeleton className="h-6 w-3/4" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-20" />
        </div>
        <Skeleton className="h-8 w-28" />
        <div className="flex gap-2">
          <Skeleton className="h-9 flex-1" />
          <Skeleton className="h-9 w-9" />
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function ProductsPage() {
  const { data: products, isLoading, isError } = useProducts();
  const [search, setSearch] = useState("");
  const [material, setMaterial] = useState("all");

  const materials = useMemo(() => {
    if (!products) return [];
    const set = new Set(
      products.map((p) => p.product.specs.material).filter(Boolean),
    );
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    if (!products) return [];
    return products
      .filter((pw) => pw.product.isActive)
      .filter((pw) => {
        const name = pw.product.name.toLowerCase();
        const q = search.toLowerCase();
        return name.includes(q);
      })
      .filter((pw) => {
        if (material === "all") return true;
        return pw.product.specs.material === material;
      });
  }, [products, search, material]);

  // Seed display data when backend has no products yet
  const displayProducts: ProductWithTiers[] =
    filtered.length === 0 && !isLoading && !search && material === "all"
      ? []
      : filtered;

  return (
    <div className="min-h-screen bg-background">
      {/* Page hero banner */}
      <section
        className="relative py-20 px-4 overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(135deg, oklch(0.14 0.015 50) 0%, oklch(0.18 0.018 50) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "url('/assets/generated/monofilament-products-hero.dim_1200x600.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 mb-4 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5">
              <Layers className="size-3.5 text-primary" />
              <span className="text-xs font-mono text-primary uppercase tracking-widest">
                Product Catalog
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
              Our Products
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Premium monofilament engineered for precision. Every grade,
              diameter, and tensile rating crafted for industrial and commercial
              applications.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-0 z-20 bg-card/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search by product name…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background font-body"
              data-ocid="products.search_input"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Select value={material} onValueChange={setMaterial}>
              <SelectTrigger
                className="w-full sm:w-44 bg-background"
                data-ocid="products.material_filter"
              >
                <Filter className="size-3.5 text-muted-foreground" />
                <SelectValue placeholder="Material" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Materials</SelectItem>
                {materials.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
                {materials.length === 0 && (
                  <SelectItem value="nylon">Nylon</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        {/* Count */}
        {!isLoading && !isError && (
          <p className="text-sm font-mono text-muted-foreground mb-6">
            {displayProducts.length} product
            {displayProducts.length !== 1 ? "s" : ""} found
          </p>
        )}

        {/* Error */}
        {isError && (
          <div
            className="flex flex-col items-center justify-center py-24 gap-4 text-center"
            data-ocid="products.error_state"
          >
            <AlertCircle className="size-12 text-destructive" />
            <p className="text-foreground font-display font-semibold text-lg">
              Failed to load products
            </p>
            <p className="text-muted-foreground">
              Please refresh the page or contact support.
            </p>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="products.loading_state"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && displayProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-28 gap-5 text-center"
            data-ocid="products.empty_state"
          >
            <div className="size-20 rounded-full bg-muted flex items-center justify-center">
              <Package className="size-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display font-bold text-xl text-foreground mb-2">
                {search || material !== "all"
                  ? "No matching products"
                  : "No products yet"}
              </p>
              <p className="text-muted-foreground text-sm max-w-sm">
                {search || material !== "all"
                  ? "Try adjusting your filters or search term."
                  : "Our catalog is being updated. Check back soon or contact us for bulk inquiries."}
              </p>
            </div>
            {(search || material !== "all") && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setMaterial("all");
                }}
                data-ocid="products.clear_filters_button"
              >
                Clear filters
              </Button>
            )}
          </motion.div>
        )}

        {/* Grid */}
        {!isLoading && !isError && displayProducts.length > 0 && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="products.list"
          >
            {displayProducts.map((pw, i) => (
              <ProductCard key={pw.product.id.toString()} pw={pw} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
