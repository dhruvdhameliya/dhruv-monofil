import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { PLACEHOLDER_IMG, useProduct, useProducts } from "@/hooks/useProducts";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import type { BulkPricingTier, CartItem, ProductWithTiers } from "@/types";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight as Next,
  Package,
  ChevronLeft as Prev,
  ShoppingCart,
  TrendingDown,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Helpers ─────────────────────────────────────────────────────────────────
function getImageUrls(pw: ProductWithTiers): string[] {
  const pwAny = pw as ProductWithTiers & {
    product: ProductWithTiers["product"] & { imageUrls?: string[] };
  };
  const urls = pwAny.product.imageUrls;
  if (urls && urls.length > 0) return urls;
  return [PLACEHOLDER_IMG];
}

function calcBulkPrice(
  qty: number,
  tiers: BulkPricingTier[],
  basePrice: number,
): number {
  const sorted = [...tiers].sort((a, b) => b.minKg - a.minKg);
  const match = sorted.find((t) => qty >= t.minKg);
  return match ? match.pricePerKg : basePrice;
}

function calcSavingsPct(base: number, tier: number): number {
  if (base === 0) return 0;
  return Math.round(((base - tier) / base) * 100);
}

// ─── Image Gallery ────────────────────────────────────────────────────────────
function ImageGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);

  function prev() {
    setActive((a) => (a === 0 ? images.length - 1 : a - 1));
  }
  function next() {
    setActive((a) => (a === images.length - 1 ? 0 : a + 1));
  }

  return (
    <div className="flex flex-col gap-3" data-ocid="product.gallery">
      {/* Main image */}
      <div className="relative overflow-hidden rounded-2xl bg-muted aspect-square">
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={images[active]}
            alt="Product"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = PLACEHOLDER_IMG;
              e.currentTarget.onerror = null;
            }}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth"
              data-ocid="product.gallery_prev"
            >
              <Prev className="size-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 size-9 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-card transition-smooth"
              data-ocid="product.gallery_next"
            >
              <Next className="size-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((url, i) => (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: image gallery positional index
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              data-ocid={`product.thumbnail.${i + 1}`}
              className={cn(
                "flex-shrink-0 size-16 rounded-lg overflow-hidden border-2 transition-smooth",
                i === active
                  ? "border-primary"
                  : "border-border hover:border-primary/50",
              )}
            >
              <img
                src={url}
                alt=""
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = PLACEHOLDER_IMG;
                  e.currentTarget.onerror = null;
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Specs Table ──────────────────────────────────────────────────────────────
function SpecsTable({ pw }: { pw: ProductWithTiers }) {
  const { specs } = pw.product;
  const rows = [
    { label: "Diameter", value: specs.diameter },
    { label: "Material", value: specs.material },
    { label: "Tensile Strength", value: specs.tensileStrength },
    { label: "Color", value: specs.color },
    { label: "Surface Finish", value: specs.surfaceFinish },
  ].filter((r) => r.value);

  return (
    <div
      className="rounded-xl border border-border overflow-hidden"
      data-ocid="product.specs_table"
    >
      <div className="bg-muted/50 px-4 py-2.5 border-b border-border">
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Technical Specifications
        </p>
      </div>
      <div className="divide-y divide-border">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center px-4 py-3">
            <span className="w-44 text-xs font-mono text-muted-foreground uppercase tracking-wide shrink-0">
              {row.label}
            </span>
            <span className="font-mono font-medium text-foreground text-sm">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Bulk Pricing Table ───────────────────────────────────────────────────────
function BulkPricingTable({
  tiers,
  basePrice,
}: { tiers: BulkPricingTier[]; basePrice: number }) {
  if (tiers.length === 0) return null;
  const sorted = [...tiers].sort((a, b) => a.minKg - b.minKg);

  return (
    <div
      className="rounded-xl border border-border overflow-hidden"
      data-ocid="product.bulk_pricing_table"
    >
      <div className="bg-primary/10 border-b border-border px-4 py-2.5 flex items-center gap-2">
        <TrendingDown className="size-4 text-primary" />
        <p className="text-xs font-mono uppercase tracking-widest text-primary">
          Bulk Pricing Tiers
        </p>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left px-4 py-2.5 text-xs font-mono text-muted-foreground">
              QUANTITY
            </th>
            <th className="text-right px-4 py-2.5 text-xs font-mono text-muted-foreground">
              PRICE/KG
            </th>
            <th className="text-right px-4 py-2.5 text-xs font-mono text-muted-foreground">
              SAVINGS
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          <tr className="bg-muted/20">
            <td className="px-4 py-3 font-mono text-foreground">
              &lt; {sorted[0]?.minKg ?? "—"} kg
            </td>
            <td className="px-4 py-3 font-mono text-right text-foreground">
              ₹{basePrice.toLocaleString("en-IN")}
            </td>
            <td className="px-4 py-3 text-right">
              <span className="text-muted-foreground text-xs">—</span>
            </td>
          </tr>
          {sorted.map((tier, i) => {
            const pct = calcSavingsPct(basePrice, tier.pricePerKg);
            const nextMin = sorted[i + 1]?.minKg;
            return (
              <tr
                key={tier.id.toString()}
                className="hover:bg-primary/5 transition-colors"
              >
                <td className="px-4 py-3 font-mono text-foreground">
                  {tier.minKg} kg{nextMin ? ` – ${nextMin - 0.1} kg` : "+"}
                </td>
                <td className="px-4 py-3 font-mono text-right text-primary font-medium">
                  ₹{tier.pricePerKg.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 text-right">
                  {pct > 0 && (
                    <Badge className="bg-primary/20 text-primary border-primary/30 text-xs font-mono">
                      {pct}% off
                    </Badge>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── Pricing Calculator ───────────────────────────────────────────────────────
function PricingCalculator({
  pw,
  qty,
  setQty,
}: {
  pw: ProductWithTiers;
  qty: number;
  setQty: (q: number) => void;
}) {
  const { tiers, product } = pw;
  const effectivePrice = calcBulkPrice(qty, tiers, product.pricePerKg);
  const isBulk = effectivePrice < product.pricePerKg;
  const total = qty * effectivePrice;
  const savings = qty * (product.pricePerKg - effectivePrice);
  const overStock = qty > product.stockKg && product.stockKg > 0;

  return (
    <div
      className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4"
      data-ocid="product.pricing_calculator"
    >
      <div className="flex items-center justify-between">
        <label
          htmlFor="qty-input"
          className="text-sm font-display font-semibold text-foreground"
        >
          Quantity (kg)
        </label>
        {product.stockKg > 0 && (
          <span className="text-xs font-mono text-muted-foreground">
            {product.stockKg.toFixed(0)} kg in stock
          </span>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setQty(Math.max(0.1, +(qty - 1).toFixed(1)))}
          className="size-9 rounded-lg border border-border bg-muted flex items-center justify-center hover:bg-primary/20 hover:border-primary/40 transition-smooth text-foreground font-bold"
          aria-label="Decrease quantity"
          data-ocid="product.qty_decrease"
        >
          −
        </button>
        <input
          id="qty-input"
          type="number"
          min={0.1}
          step={0.1}
          value={qty}
          onChange={(e) => {
            const v = Number.parseFloat(e.target.value);
            if (!Number.isNaN(v) && v >= 0.1) setQty(+v.toFixed(1));
          }}
          className="flex-1 h-9 rounded-lg border border-input bg-background px-3 text-center font-mono text-foreground focus:ring-2 focus:ring-ring focus:outline-none"
          data-ocid="product.qty_input"
        />
        <button
          type="button"
          onClick={() => setQty(+(qty + 1).toFixed(1))}
          className="size-9 rounded-lg border border-border bg-muted flex items-center justify-center hover:bg-primary/20 hover:border-primary/40 transition-smooth text-foreground font-bold"
          aria-label="Increase quantity"
          data-ocid="product.qty_increase"
        >
          +
        </button>
      </div>

      {/* Dynamic bulk tier notification */}
      <AnimatePresence>
        {isBulk && (
          <motion.div
            key="bulk-notif"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-2.5 rounded-lg bg-primary/10 border border-primary/30 px-3.5 py-3"
            data-ocid="product.bulk_applied_notification"
          >
            <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-primary">
                Bulk Pricing Applied!
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Price dropped from ₹{product.pricePerKg.toLocaleString("en-IN")}
                /kg to{" "}
                <span className="text-primary font-mono font-bold">
                  ₹{effectivePrice.toLocaleString("en-IN")}/kg
                </span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stock warning */}
      <AnimatePresence>
        {overStock && (
          <motion.div
            key="stock-warn"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-2.5 rounded-lg bg-destructive/10 border border-destructive/30 px-3.5 py-3"
            data-ocid="product.stock_warning"
          >
            <AlertTriangle className="size-4 text-destructive shrink-0" />
            <p className="text-sm text-destructive">
              Only {product.stockKg.toFixed(0)} kg available. Please reduce
              quantity.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Price breakdown */}
      <div className="rounded-lg bg-muted/40 border border-border px-4 py-3 space-y-1.5">
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground font-mono">
            {qty} kg × ₹{effectivePrice.toLocaleString("en-IN")}/kg
          </span>
          <span className="font-display font-bold text-xl text-primary">
            ₹
            {total.toLocaleString("en-IN", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
          </span>
        </div>
        {isBulk && savings > 0 && (
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground">You save</span>
            <span className="text-primary font-mono">
              ₹
              {savings.toLocaleString("en-IN", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Related Products ─────────────────────────────────────────────────────────
function RelatedProducts({
  pw,
  currentId,
}: { pw: ProductWithTiers[] | undefined; currentId: string }) {
  if (!pw || pw.length === 0) return null;
  const related = pw
    .filter((p) => p.product.id.toString() !== currentId)
    .slice(0, 3);
  if (related.length === 0) return null;

  return (
    <section className="mt-16" data-ocid="product.related_section">
      <Separator className="mb-10" />
      <h2 className="font-display font-bold text-2xl text-foreground mb-6">
        Related Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {related.map((rp, i) => {
          const rpAny = rp as typeof rp & {
            product: typeof rp.product & { imageUrls?: string[] };
          };
          const imgUrl = rpAny.product.imageUrls?.[0] ?? PLACEHOLDER_IMG;
          return (
            <Link
              key={rp.product.id.toString()}
              to="/products/$productId"
              params={{ productId: rp.product.id.toString() }}
              data-ocid={`product.related_item.${i + 1}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-xl border border-border overflow-hidden bg-card hover:border-primary/50 transition-smooth"
              >
                <div className="h-36 overflow-hidden bg-muted">
                  <img
                    src={imgUrl}
                    alt={rp.product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    onError={(e) => {
                      e.currentTarget.src = PLACEHOLDER_IMG;
                      e.currentTarget.onerror = null;
                    }}
                  />
                </div>
                <div className="p-4">
                  <p className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {rp.product.name}
                  </p>
                  <p className="font-mono text-primary text-sm mt-1">
                    ₹{rp.product.pricePerKg.toLocaleString("en-IN")}/kg
                  </p>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function ProductDetailPage() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const navigate = useNavigate();
  const productIdBig = BigInt(productId);

  const { data: pw, isLoading, isError } = useProduct(productIdBig);
  const { data: allProducts } = useProducts();
  const { addItem } = useCartStore();

  const [qty, setQty] = useState(1);

  const images = pw ? getImageUrls(pw) : [PLACEHOLDER_IMG];
  const isInStock = pw ? pw.product.stockKg > 0 : false;
  const effectivePrice = pw
    ? calcBulkPrice(qty, pw.tiers, pw.product.pricePerKg)
    : 0;

  const { user, openLoginModal } = useAuthStore();

  const handleAddToCart = useCallback(() => {
    if (!pw) return;
    // Auth intercept: require login before adding to cart (check both user and identity)
    if (!user) {
      openLoginModal(`/products/${productId}`);
      return;
    }
    if (qty > pw.product.stockKg && pw.product.stockKg > 0) {
      toast.error(`Only ${pw.product.stockKg.toFixed(0)} kg available`);
      return;
    }
    const cartItem: CartItem = {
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
        surfaceFinish: pw.product.specs.surfaceFinish,
      },
    };
    addItem(cartItem);
    toast.success(`${pw.product.name} (${qty} kg) added to cart`);
  }, [
    pw,
    qty,
    effectivePrice,
    images,
    addItem,
    user,
    openLoginModal,
    productId,
  ]);

  const handleBuyNow = useCallback(() => {
    if (!pw) return;
    // Auth intercept: require login before buy now
    if (!user) {
      openLoginModal("/checkout");
      return;
    }
    if (qty > pw.product.stockKg && pw.product.stockKg > 0) {
      toast.error(`Only ${pw.product.stockKg.toFixed(0)} kg available`);
      return;
    }
    const cartItem: CartItem = {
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
        surfaceFinish: pw.product.specs.surfaceFinish,
      },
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
    openLoginModal,
  ]);

  // Error / not found
  if (!isLoading && (isError || (!pw && !isLoading))) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background"
        data-ocid="product.error_state"
      >
        <Package className="size-16 text-muted-foreground" />
        <div className="text-center">
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            Product not found
          </h2>
          <p className="text-muted-foreground">
            This product may have been removed or is no longer available.
          </p>
        </div>
        <Button asChild variant="outline" data-ocid="product.back_button">
          <Link to="/products">Back to Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-2 mb-8 text-sm"
          aria-label="Breadcrumb"
        >
          <Link
            to="/products"
            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            data-ocid="product.breadcrumb_products_link"
          >
            <ChevronLeft className="size-4" />
            Products
          </Link>
          {pw && (
            <>
              <span className="text-border">/</span>
              <span className="text-foreground font-medium truncate max-w-xs">
                {pw.product.name}
              </span>
            </>
          )}
        </nav>

        {/* Loading state */}
        {isLoading && (
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            data-ocid="product.loading_state"
          >
            <div className="flex flex-col gap-3">
              <Skeleton className="aspect-square rounded-2xl" />
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="size-16 rounded-lg" />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-5">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-44 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        )}

        {/* Product content */}
        {!isLoading && pw && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: gallery */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ImageGallery images={images} />
            </motion.div>

            {/* Right: details */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge
                    variant="outline"
                    className="font-mono text-xs border-primary/40 text-primary"
                  >
                    {pw.product.specs.material}
                  </Badge>
                  {isInStock ? (
                    <Badge
                      className="bg-primary/15 text-primary border-primary/30 font-mono text-xs"
                      data-ocid="product.in_stock_badge"
                    >
                      <CheckCircle2 className="size-3 mr-1" />
                      In Stock
                    </Badge>
                  ) : (
                    <Badge
                      variant="destructive"
                      className="font-mono text-xs"
                      data-ocid="product.out_of_stock_badge"
                    >
                      Out of Stock
                    </Badge>
                  )}
                </div>
                <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground leading-tight">
                  {pw.product.name}
                </h1>
                {pw.product.description && (
                  <p className="text-muted-foreground mt-3 leading-relaxed">
                    {pw.product.description}
                  </p>
                )}
              </div>

              {/* Base price display */}
              <div className="flex items-baseline gap-2">
                <span className="font-display font-bold text-4xl text-primary">
                  ₹{pw.product.pricePerKg.toLocaleString("en-IN")}
                </span>
                <span className="text-muted-foreground font-mono">/kg</span>
                {pw.tiers.length > 0 && (
                  <span className="text-xs text-muted-foreground ml-2">
                    (bulk discounts available)
                  </span>
                )}
              </div>

              {/* Specs */}
              <SpecsTable pw={pw} />

              {/* Bulk pricing tiers */}
              {pw.tiers.length > 0 && (
                <BulkPricingTable
                  tiers={pw.tiers}
                  basePrice={pw.product.pricePerKg}
                />
              )}

              {/* Quantity calculator */}
              <PricingCalculator pw={pw} qty={qty} setQty={setQty} />

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleAddToCart}
                  disabled={!isInStock || qty > pw.product.stockKg}
                  className="flex-1 h-12 text-base font-display font-semibold"
                  data-ocid="product.add_to_cart_button"
                >
                  <ShoppingCart className="size-5" />
                  Add to Cart
                </Button>
                <Button
                  onClick={handleBuyNow}
                  disabled={!isInStock || qty > pw.product.stockKg}
                  variant="outline"
                  className="flex-1 h-12 text-base font-display font-semibold border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                  data-ocid="product.buy_now_button"
                >
                  <Zap className="size-5" />
                  Buy Now
                </Button>
              </div>

              {!isInStock && (
                <p
                  className="text-sm text-destructive text-center"
                  data-ocid="product.out_of_stock_message"
                >
                  This product is currently out of stock. Contact us for restock
                  inquiries.
                </p>
              )}
            </motion.div>
          </div>
        )}

        {/* Related products */}
        {!isLoading && pw && (
          <RelatedProducts pw={allProducts} currentId={productId} />
        )}
      </div>
    </div>
  );
}
