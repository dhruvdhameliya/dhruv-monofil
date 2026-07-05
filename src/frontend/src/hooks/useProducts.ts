import { createActor } from "@/backend";
import type { ProductWithTiers } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

// ─── Helpers ─────────────────────────────────────────────────────────────────

export const PLACEHOLDER_IMG =
  "https://placehold.co/400x300/1a1a1a/888888?text=No+Image";

/**
 * Safely extract a displayable URL from an ExternalBlob.
 * Returns PLACEHOLDER_IMG if the blob is missing or getDirectURL throws.
 */
export function blobToUrl(blob: unknown): string {
  if (!blob) return PLACEHOLDER_IMG;
  try {
    const b = blob as { getDirectURL?: () => string };
    const url = typeof b.getDirectURL === "function" ? b.getDirectURL() : "";
    return url || PLACEHOLDER_IMG;
  } catch {
    return PLACEHOLDER_IMG;
  }
}

/**
 * Normalise a ProductWithTiers coming from the actor so that
 * imageUrls (string[]) is always populated from imageBlobs.
 */
export function normalizeProductWithTiers(
  pw: ProductWithTiers,
): ProductWithTiers {
  const urls = (pw.product.imageBlobs ?? []).map(blobToUrl);
  // Inject a synthetic imageUrls property used by UI components.
  // We keep imageBlobs intact so ExternalBlob methods still work.
  return {
    ...pw,
    product: {
      ...pw.product,
      imageUrls: urls.length > 0 ? urls : [PLACEHOLDER_IMG],
    } as (typeof pw)["product"] & { imageUrls: string[] },
  };
}

export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ProductWithTiers[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getProducts();
      return raw.map(normalizeProductWithTiers);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useProduct(productId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ProductWithTiers | null>({
    queryKey: ["product", productId?.toString()],
    queryFn: async () => {
      if (!actor || productId == null) return null;
      const raw = await actor.getProduct(productId);
      if (!raw) return null;
      return normalizeProductWithTiers(raw);
    },
    enabled: !!actor && !isFetching && productId != null,
    staleTime: 30_000,
  });
}
