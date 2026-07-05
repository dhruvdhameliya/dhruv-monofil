import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { PLACEHOLDER_IMG } from "@/hooks/useProducts";
import type { ProductWithTiers, TierInput } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  GripVertical,
  Loader2,
  Package,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface TierRow extends TierInput {
  _key: string;
}

export default function AdminProductFormPage() {
  const params = useParams({ strict: false }) as { productId?: string };
  const isEdit = !!params.productId;
  const navigate = useNavigate();
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [diameter, setDiameter] = useState("");
  const [tensileStrength, setTensileStrength] = useState("");
  const [material, setMaterial] = useState("");
  const [color, setColor] = useState("");
  const [surfaceFinish, setSurfaceFinish] = useState("");
  const [pricePerKg, setPricePerKg] = useState("");
  const [stockKg, setStockKg] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [tiers, setTiers] = useState<TierRow[]>([]);
  const [tierMinKg, setTierMinKg] = useState("");
  const [tierPrice, setTierPrice] = useState("");
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  // Load product if editing
  const { data: existing, isLoading: loadingExisting } =
    useQuery<ProductWithTiers | null>({
      queryKey: ["admin", "product", params.productId],
      queryFn: async () => {
        if (!actor || !params.productId) return null;
        return actor.getProduct(BigInt(params.productId));
      },
      enabled: !!actor && !isFetching && isEdit,
    });

  useEffect(() => {
    if (existing) {
      const p = existing.product;
      setName(p.name);
      setDescription(p.description);
      setDiameter(p.specs.diameter);
      setTensileStrength(p.specs.tensileStrength);
      setMaterial(p.specs.material);
      setColor(p.specs.color);
      setSurfaceFinish(p.specs.surfaceFinish);
      setPricePerKg(String(p.pricePerKg));
      setStockKg(String(p.stockKg));
      setIsActive(p.isActive);
      setTiers(
        existing.tiers.map((t) => ({
          minKg: t.minKg,
          pricePerKg: t.pricePerKg,
          _key: String(t.id),
        })),
      );
      const urls = (p.imageBlobs ?? [])
        .map((b) => {
          try {
            return b.getDirectURL();
          } catch {
            return null;
          }
        })
        .filter(Boolean) as string[];
      setPreviewUrls(urls);
    }
  }, [existing]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      if (!name.trim()) throw new Error("Product name is required");
      const parsedPrice = Number.parseFloat(pricePerKg);
      const parsedStock = Number.parseFloat(stockKg);
      if (Number.isNaN(parsedPrice) || parsedPrice <= 0)
        throw new Error("Invalid price");
      if (Number.isNaN(parsedStock) || parsedStock < 0)
        throw new Error("Invalid stock quantity");

      // Upload images via ExternalBlob if any new files
      const { ExternalBlob } = await import("@/backend");
      const uploadedBlobs = await Promise.all(
        imageFiles.map(async (file) => {
          const bytes = new Uint8Array(await file.arrayBuffer());
          return ExternalBlob.fromBytes(bytes);
        }),
      );

      // For edit: keep existing blobs + new ones
      const existingBlobs =
        isEdit && existing ? (existing.product.imageBlobs ?? []) : [];
      const allBlobs = [...existingBlobs, ...uploadedBlobs];

      const input = {
        name: name.trim(),
        description: description.trim(),
        specs: { diameter, tensileStrength, material, color, surfaceFinish },
        pricePerKg: parsedPrice,
        stockKg: parsedStock,
        isActive,
        imageBlobs: allBlobs,
      };

      let productId: bigint;
      if (isEdit && params.productId) {
        const r = await actor.updateProduct(BigInt(params.productId), input);
        if (r.__kind__ === "err") throw new Error(r.err);
        productId = BigInt(params.productId);
      } else {
        const r = await actor.createProduct(input);
        if (r.__kind__ === "err") throw new Error(r.err);
        productId = r.ok;
      }

      // Save tiers
      if (tiers.length > 0) {
        const tierInputs = tiers.map(({ minKg, pricePerKg: p }) => ({
          minKg,
          pricePerKg: p,
        }));
        const tr = await actor.setBulkPricingTiers(productId, tierInputs);
        if (tr.__kind__ === "err") throw new Error(tr.err);
      }
      return productId;
    },
    onSuccess: () => {
      toast.success(
        isEdit
          ? "Product updated successfully"
          : "Product created successfully",
      );
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      navigate({ to: "/admin/products" });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const addTier = () => {
    if (!tierMinKg || !tierPrice) return;
    const minKg = Number.parseFloat(tierMinKg);
    const price = Number.parseFloat(tierPrice);
    if (Number.isNaN(minKg) || Number.isNaN(price)) return;
    setTiers((prev) => [
      ...prev,
      { minKg, pricePerKg: price, _key: `t-${Date.now()}` },
    ]);
    setTierMinKg("");
    setTierPrice("");
  };

  const removeTier = (key: string) =>
    setTiers((prev) => prev.filter((t) => t._key !== key));

  const basePrice = Number.parseFloat(pricePerKg) || 0;

  if (isEdit && loadingExisting) {
    return (
      <div className="space-y-4 max-w-3xl">
        {Array.from({ length: 6 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
          <Skeleton key={i} className="h-12 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl" data-ocid="admin_product_form.page">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to="/admin/products">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 text-muted-foreground hover:text-foreground"
            data-ocid="admin_product_form.back_link"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-5" />
        <h1 className="font-display text-xl font-bold text-foreground">
          {isEdit ? "Edit Product" : "New Product"}
        </h1>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveMutation.mutate();
        }}
        className="space-y-6"
      >
        {/* Basic Info */}
        <section className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
            Product Details
          </h2>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-xs font-medium">
                Product Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. High-Tensile Nylon Monofilament"
                required
                data-ocid="admin_product_form.name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="desc" className="text-xs font-medium">
                Description
              </Label>
              <Textarea
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Detailed product description…"
                className="resize-none"
                data-ocid="admin_product_form.description_textarea"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="price" className="text-xs font-medium">
                  Base Price (₹/kg) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={pricePerKg}
                  onChange={(e) => setPricePerKg(e.target.value)}
                  placeholder="0.00"
                  required
                  data-ocid="admin_product_form.price_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="stock" className="text-xs font-medium">
                  Stock (kg) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="stock"
                  type="number"
                  min="0"
                  step="0.1"
                  value={stockKg}
                  onChange={(e) => setStockKg(e.target.value)}
                  placeholder="0"
                  required
                  data-ocid="admin_product_form.stock_input"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-lg border border-border">
              <Switch
                checked={isActive}
                onCheckedChange={setIsActive}
                id="active"
                data-ocid="admin_product_form.active_toggle"
              />
              <Label htmlFor="active" className="text-sm cursor-pointer">
                {isActive
                  ? "Active — visible to customers"
                  : "Inactive — hidden from store"}
              </Label>
            </div>
          </div>
        </section>

        {/* Technical Specs */}
        <section className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
            Technical Specifications
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                id: "diameter",
                label: "Diameter (mm)",
                value: diameter,
                set: setDiameter,
                placeholder: "e.g. 0.20",
              },
              {
                id: "tensile",
                label: "Tensile Strength (cN/dtex)",
                value: tensileStrength,
                set: setTensileStrength,
                placeholder: "e.g. 4.5",
              },
              {
                id: "material",
                label: "Material Type",
                value: material,
                set: setMaterial,
                placeholder: "e.g. Nylon 6",
              },
              {
                id: "color",
                label: "Color",
                value: color,
                set: setColor,
                placeholder: "e.g. Clear/Transparent",
              },
              {
                id: "surface",
                label: "Surface Finish",
                value: surfaceFinish,
                set: setSurfaceFinish,
                placeholder: "e.g. Smooth",
              },
            ].map(({ id, label, value, set, placeholder }) => (
              <div key={id} className="space-y-1.5">
                <Label htmlFor={id} className="text-xs font-medium">
                  {label}
                </Label>
                <Input
                  id={id}
                  value={value}
                  onChange={(e) => set(e.target.value)}
                  placeholder={placeholder}
                  data-ocid={`admin_product_form.${id}_input`}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Images */}
        <section className="bg-card border border-border rounded-xl p-5 space-y-4">
          <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
            Product Images
          </h2>
          <button
            type="button"
            className="w-full border-2 border-dashed border-border hover:border-primary/40 rounded-xl p-8 text-center transition-smooth cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) =>
              e.key === "Enter" && fileInputRef.current?.click()
            }
            data-ocid="admin_product_form.image_dropzone"
          >
            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm font-medium text-foreground">
              Drop images here or click to upload
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PNG, JPG up to 10MB each
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                setImageFiles((prev) => [...prev, ...files]);
                const urls = files.map((f) => URL.createObjectURL(f));
                setPreviewUrls((prev) => [...prev, ...urls]);
              }}
            />
          </button>
          {previewUrls.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {previewUrls.map((url, i) => (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable positional index for image preview
                  key={i}
                  className="relative group rounded-lg overflow-hidden aspect-square border border-border"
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
                  <button
                    type="button"
                    className="absolute top-1 right-1 bg-background/80 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-smooth"
                    onClick={() => {
                      setPreviewUrls((p) => p.filter((_, j) => j !== i));
                      // If this is a new file (not from existing blobs), remove it
                      const existingCount =
                        isEdit && existing
                          ? (existing.product.imageBlobs ?? []).length
                          : 0;
                      if (i >= existingCount) {
                        setImageFiles((prev) =>
                          prev.filter((_, j) => j !== i - existingCount),
                        );
                      }
                    }}
                    aria-label="Remove image"
                  >
                    <X className="h-3 w-3 text-destructive" />
                  </button>
                  {i === 0 && (
                    <Badge className="absolute bottom-1 left-1 text-[10px] px-1.5 py-0.5 bg-primary">
                      Primary
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Bulk Pricing Tiers */}
        <section className="bg-card border border-border rounded-xl p-5 space-y-4">
          <div>
            <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">
              Bulk Pricing Tiers
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Set volume discounts for large orders
            </p>
          </div>

          {/* Add tier row */}
          <div className="flex gap-2 items-end">
            <div className="flex-1 space-y-1.5">
              <Label className="text-xs">Min. Quantity (kg)</Label>
              <Input
                type="number"
                min="1"
                step="1"
                value={tierMinKg}
                onChange={(e) => setTierMinKg(e.target.value)}
                placeholder="e.g. 100"
                data-ocid="admin_product_form.tier_min_kg_input"
              />
            </div>
            <div className="flex-1 space-y-1.5">
              <Label className="text-xs">Price per kg (₹)</Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={tierPrice}
                onChange={(e) => setTierPrice(e.target.value)}
                placeholder="e.g. 180"
                data-ocid="admin_product_form.tier_price_input"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={addTier}
              className="gap-1.5"
              data-ocid="admin_product_form.add_tier_button"
            >
              <Plus className="h-4 w-4" /> Add Tier
            </Button>
          </div>

          {tiers.length > 0 && (
            <div className="border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground w-8">
                      <GripVertical className="h-3 w-3" />
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">
                      Min. Qty (kg)
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-muted-foreground">
                      Price/kg (₹)
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-medium text-muted-foreground">
                      Savings vs Base
                    </th>
                    <th className="px-3 py-2 w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {tiers
                    .sort((a, b) => a.minKg - b.minKg)
                    .map((tier, i) => {
                      const savings =
                        basePrice > 0
                          ? (
                              ((basePrice - tier.pricePerKg) / basePrice) *
                              100
                            ).toFixed(1)
                          : "—";
                      return (
                        <tr
                          key={tier._key}
                          className="hover:bg-muted/30"
                          data-ocid={`admin_product_form.tier_row.${i + 1}`}
                        >
                          <td className="px-3 py-2.5 text-muted-foreground">
                            <GripVertical className="h-3.5 w-3.5" />
                          </td>
                          <td className="px-3 py-2.5 font-mono font-semibold">
                            {tier.minKg}+ kg
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono">
                            ₹{tier.pricePerKg.toFixed(2)}
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            {basePrice > 0 && tier.pricePerKg < basePrice ? (
                              <Badge
                                variant="outline"
                                className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs"
                              >
                                -{savings}%
                              </Badge>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                —
                              </span>
                            )}
                          </td>
                          <td className="px-3 py-2.5">
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-destructive"
                              onClick={() => removeTier(tier._key)}
                              data-ocid={`admin_product_form.tier_delete_button.${i + 1}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}

          {tiers.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-4 border border-dashed border-border rounded-lg">
              No bulk tiers yet. Add a tier above to offer volume discounts.
            </p>
          )}
        </section>

        {/* Actions */}
        <div className="flex items-center gap-3 pb-6">
          <Button
            type="submit"
            disabled={saveMutation.isPending}
            className="gap-2 font-semibold min-w-32"
            data-ocid="admin_product_form.save_button"
          >
            {saveMutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving…
              </>
            ) : (
              <>
                <Package className="h-4 w-4" />
                {isEdit ? "Update Product" : "Create Product"}
              </>
            )}
          </Button>
          <Link to="/admin/products">
            <Button
              type="button"
              variant="outline"
              data-ocid="admin_product_form.cancel_button"
            >
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
