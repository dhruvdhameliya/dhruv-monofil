import { createActor } from "@/backend";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { PLACEHOLDER_IMG } from "@/hooks/useProducts";
import { useProducts } from "@/hooks/useQueries";
import type { ProductWithTiers } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  const { data: products, isLoading } = useProducts();

  const deleteMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      const result = await actor.deleteProduct(id);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      toast.success("Product deleted");
      qc.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const fmtCurrency = (v: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(v);

  const filtered = (products ?? []).filter(
    (p) =>
      p.product.name.toLowerCase().includes(search.toLowerCase()) ||
      p.product.specs.material.toLowerCase().includes(search.toLowerCase()),
  );

  const stockBadge = (kg: number) => {
    if (kg === 0)
      return (
        <Badge
          variant="outline"
          className="bg-destructive/10 text-destructive border-destructive/20 text-xs"
        >
          Out of Stock
        </Badge>
      );
    if (kg < 50)
      return (
        <Badge
          variant="outline"
          className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-xs"
        >
          <AlertTriangle className="h-2.5 w-2.5 mr-1" />
          {kg} kg
        </Badge>
      );
    return (
      <Badge
        variant="outline"
        className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs"
      >
        <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
        {kg} kg
      </Badge>
    );
  };

  return (
    <div className="space-y-6" data-ocid="admin_products.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Products
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {products?.length ?? 0} products in catalog
          </p>
        </div>
        <Link to="/admin/products/new">
          <Button
            className="gap-2 font-semibold"
            data-ocid="admin_products.add_button"
          >
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name or material…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-10 bg-card"
          data-ocid="admin_products.search_input"
        />
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-muted-foreground"
            data-ocid="admin_products.empty_state"
          >
            <Package className="h-12 w-12 mb-3 opacity-30" />
            <p className="font-medium">No products found</p>
            <p className="text-sm mt-1">
              Add your first product to get started
            </p>
            <Link to="/admin/products/new" className="mt-4">
              <Button size="sm" className="gap-2">
                <Plus className="h-3.5 w-3.5" />
                Add Product
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {[
                    "Product",
                    "Material / Diameter",
                    "Price/kg",
                    "Stock",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((pw: ProductWithTiers, i: number) => {
                  const p = pw.product;
                  const pwAny = pw as ProductWithTiers & {
                    product: ProductWithTiers["product"] & {
                      imageUrls?: string[];
                    };
                  };
                  const img = pwAny.product.imageUrls?.[0] ?? null;
                  return (
                    <tr
                      key={String(p.id)}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`admin_products.item.${i + 1}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0 border border-border">
                            {img ? (
                              <img
                                src={img}
                                alt={p.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.src = PLACEHOLDER_IMG;
                                  e.currentTarget.onerror = null;
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="h-4 w-4 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground truncate max-w-[180px]">
                              {p.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {p.specs.color}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs font-medium text-foreground">
                          {p.specs.material}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {p.specs.diameter} mm
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="font-mono font-semibold text-sm text-foreground">
                          {fmtCurrency(p.pricePerKg)}/kg
                        </span>
                        {pw.tiers.length > 0 && (
                          <p className="text-xs text-primary">
                            {pw.tiers.length} bulk tier
                            {pw.tiers.length > 1 ? "s" : ""}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3">{stockBadge(p.stockKg)}</td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="outline"
                          className={
                            p.isActive
                              ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs"
                              : "bg-muted text-muted-foreground border-border text-xs"
                          }
                        >
                          {p.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Link
                            to="/admin/products/$productId/edit"
                            params={{ productId: String(p.id) }}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                              data-ocid={`admin_products.edit_button.${i + 1}`}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </Button>
                          </Link>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                                data-ocid={`admin_products.delete_button.${i + 1}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete Product?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently delete{" "}
                                  <strong>{p.name}</strong>. This action cannot
                                  be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel
                                  data-ocid={`admin_products.delete_cancel_button.${i + 1}`}
                                >
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  className="bg-destructive hover:bg-destructive/90"
                                  onClick={() => deleteMutation.mutate(p.id)}
                                  data-ocid={`admin_products.delete_confirm_button.${i + 1}`}
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
