import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import type { ReferralCode, ReferralCodeInput } from "@/types";
import { DiscountType } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { Check, Copy, Loader2, Plus, RefreshCw, Tag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(
    { length: 8 },
    () => chars[Math.floor(Math.random() * chars.length)],
  ).join("");
}

export default function AdminReferralsPage() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState(generateCode());
  const [discountType, setDiscountType] = useState<DiscountType>(
    DiscountType.Percentage,
  );
  const [discountValue, setDiscountValue] = useState("");
  const [maxUses, setMaxUses] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();

  const { data: codes, isLoading } = useQuery<ReferralCode[]>({
    queryKey: ["admin", "referral-codes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReferralCodes();
    },
    enabled: !!actor && !isFetching,
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      const input: ReferralCodeInput = {
        code,
        discountType,
        discountValue: Number.parseFloat(discountValue),
        maxUses: maxUses ? BigInt(maxUses) : undefined,
        expiresAt: expiresAt
          ? BigInt(new Date(expiresAt).getTime() * 1_000_000)
          : undefined,
      };
      const r = await actor.createReferralCode(input);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => {
      toast.success("Referral code created");
      qc.invalidateQueries({ queryKey: ["admin", "referral-codes"] });
      setOpen(false);
      setDiscountValue("");
      setMaxUses("");
      setExpiresAt("");
      setCode(generateCode());
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const copyCode = (c: string) => {
    navigator.clipboard.writeText(c);
    setCopied(c);
    setTimeout(() => setCopied(null), 2000);
    toast.success("Code copied to clipboard");
  };

  const fmtDate = (ts: bigint | undefined) =>
    ts ? format(new Date(Number(ts / 1_000_000n)), "dd MMM yyyy") : "No expiry";

  const isExpired = (code: ReferralCode) => {
    if (!code.expiresAt) return false;
    return Number(code.expiresAt / 1_000_000n) < Date.now();
  };

  const isMaxed = (code: ReferralCode) => {
    if (!code.maxUses) return false;
    return code.usageCount >= code.maxUses;
  };

  return (
    <div className="space-y-6" data-ocid="admin_referrals.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Referral Codes
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {codes?.length ?? 0} codes created
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="gap-2 font-semibold"
              data-ocid="admin_referrals.create_button"
            >
              <Plus className="h-4 w-4" /> Create Code
            </Button>
          </DialogTrigger>
          <DialogContent
            className="max-w-md"
            data-ocid="admin_referrals.dialog"
          >
            <DialogHeader>
              <DialogTitle className="font-display">
                Create Referral Code
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              {/* Code field */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Code
                </Label>
                <div className="flex gap-2">
                  <Input
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    className="font-mono tracking-widest uppercase"
                    data-ocid="admin_referrals.code_input"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="px-3"
                    onClick={() => setCode(generateCode())}
                    aria-label="Generate new code"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* Discount type */}
              <div className="space-y-2">
                <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Discount Type
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      value: DiscountType.Percentage,
                      label: "Percentage (%)",
                      sub: "e.g. 10% off",
                    },
                    {
                      value: DiscountType.Fixed,
                      label: "Fixed Amount (₹)",
                      sub: "e.g. ₹500 off",
                    },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setDiscountType(opt.value)}
                      className={`p-3 rounded-lg border text-left text-xs transition-smooth ${
                        discountType === opt.value
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-border hover:border-primary/40 text-foreground"
                      }`}
                    >
                      <p className="font-semibold">{opt.label}</p>
                      <p className="text-muted-foreground mt-0.5">{opt.sub}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Discount value */}
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">
                  {discountType === DiscountType.Percentage
                    ? "Discount (%)"
                    : "Discount Amount (₹)"}
                </Label>
                <Input
                  type="number"
                  min="0"
                  max={
                    discountType === DiscountType.Percentage ? "100" : undefined
                  }
                  step="0.01"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  placeholder={
                    discountType === DiscountType.Percentage
                      ? "e.g. 10"
                      : "e.g. 500"
                  }
                  required
                  data-ocid="admin_referrals.discount_value_input"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium">
                    Max Uses (optional)
                  </Label>
                  <Input
                    type="number"
                    min="1"
                    value={maxUses}
                    onChange={(e) => setMaxUses(e.target.value)}
                    placeholder="Unlimited"
                    data-ocid="admin_referrals.max_uses_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium">
                    Expiry Date (optional)
                  </Label>
                  <Input
                    type="date"
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                    data-ocid="admin_referrals.expiry_input"
                  />
                </div>
              </div>
            </div>
            <DialogFooter className="gap-2">
              <Button
                variant="outline"
                onClick={() => setOpen(false)}
                data-ocid="admin_referrals.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={() => createMutation.mutate()}
                disabled={createMutation.isPending || !discountValue}
                className="gap-2"
                data-ocid="admin_referrals.confirm_button"
              >
                {createMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Tag className="h-4 w-4" />
                )}
                Create Code
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
              <Skeleton key={i} className="h-14 rounded-lg" />
            ))}
          </div>
        ) : (codes ?? []).length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-14 text-muted-foreground"
            data-ocid="admin_referrals.empty_state"
          >
            <Tag className="h-10 w-10 mb-3 opacity-30" />
            <p className="font-medium">No referral codes yet</p>
            <p className="text-sm mt-1">
              Create your first code to start rewarding customers
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {[
                    "Code",
                    "Discount",
                    "Max Uses",
                    "Used",
                    "Expiry",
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
                {(codes ?? []).map((rc, i) => {
                  const expired = isExpired(rc);
                  const maxed = isMaxed(rc);
                  const inactive = !rc.isActive || expired || maxed;
                  return (
                    <tr
                      key={String(rc.id)}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`admin_referrals.item.${i + 1}`}
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono font-bold text-foreground tracking-wider text-xs bg-muted px-2 py-1 rounded">
                          {rc.code}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-primary">
                          {rc.discountType === DiscountType.Percentage
                            ? `${rc.discountValue}%`
                            : `₹${rc.discountValue}`}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                        {rc.maxUses ? String(rc.maxUses) : "∞"}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">
                        <span
                          className={
                            maxed
                              ? "text-destructive font-semibold"
                              : "text-foreground"
                          }
                        >
                          {String(rc.usageCount)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {fmtDate(rc.expiresAt)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="outline"
                          className={
                            inactive
                              ? "bg-muted text-muted-foreground border-border text-xs"
                              : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-xs"
                          }
                        >
                          {expired
                            ? "Expired"
                            : maxed
                              ? "Maxed"
                              : rc.isActive
                                ? "Active"
                                : "Inactive"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                          onClick={() => copyCode(rc.code)}
                          aria-label="Copy code"
                          data-ocid={`admin_referrals.copy_button.${i + 1}`}
                        >
                          {copied === rc.code ? (
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </Button>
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
