import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/store/authStore";
import { useCartStore, useCartTotal } from "@/store/cartStore";
import type { CartItem } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    removeItem,
    updateQuantity,
    applyReferralCode,
    removeReferralCode,
    referralCode,
    discountAmount,
  } = useCartStore();
  const { subtotal, total, totalKg } = useCartTotal();
  const { user, openLoginModal } = useAuthStore();
  const { actor } = useActor(createActor);

  const [promoInput, setPromoInput] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);

  const handleQuantityChange = (item: CartItem, delta: number) => {
    const next = Math.max(
      0.1,
      Number.parseFloat((item.quantityKg + delta).toFixed(2)),
    );
    updateQuantity(item.productId, next);
  };

  const handleManualQty = (item: CartItem, val: string) => {
    const num = Number.parseFloat(val);
    if (!Number.isNaN(num) && num > 0) updateQuantity(item.productId, num);
  };

  const handleApplyPromo = async () => {
    if (!promoInput.trim()) return;
    setPromoLoading(true);
    try {
      const code = promoInput.trim().toUpperCase();
      const result = actor ? await actor.validateReferralCode(code) : null;
      if (result) {
        const discount =
          result.discountType.toString() === "Percentage"
            ? (subtotal * result.discountValue) / 100
            : result.discountValue;
        applyReferralCode(code, discount);
        toast.success(
          `Referral code applied! You saved ₹${discount.toFixed(2)}`,
        );
      } else {
        toast.error("Invalid or expired referral code");
      }
    } finally {
      setPromoLoading(false);
    }
  };

  const handleProceedCheckout = () => {
    if (!user) {
      openLoginModal("/checkout");
      return;
    }
    navigate({ to: "/checkout" });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4">
        <div
          className="w-24 h-24 rounded-full bg-muted flex items-center justify-center"
          data-ocid="cart.empty_state"
        >
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">
            Your cart is empty
          </h2>
          <p className="text-muted-foreground max-w-sm">
            Looks like you haven't added any monofilament products yet. Browse
            our industrial-grade catalog.
          </p>
        </div>
        <Link to="/products">
          <Button
            size="lg"
            className="gap-2"
            data-ocid="cart.continue_shopping_button"
          >
            <Package className="w-4 h-4" />
            Browse Products
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground">
          Your Cart
        </h1>
        <p className="text-muted-foreground mt-1">
          {items.length} product{items.length !== 1 ? "s" : ""} ·{" "}
          {totalKg.toFixed(2)} kg total
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence initial={false}>
            {items.map((item, index) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -30, height: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                data-ocid={`cart.item.${index + 1}`}
                className="bg-card border border-border rounded-xl p-4 sm:p-5 flex gap-4"
              >
                {/* Product Image */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-foreground truncate">
                        {item.productName}
                      </h3>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.specs.diameter && (
                          <Badge variant="secondary" className="text-xs">
                            ⌀ {item.specs.diameter}
                          </Badge>
                        )}
                        {item.specs.material && (
                          <Badge variant="secondary" className="text-xs">
                            {item.specs.material}
                          </Badge>
                        )}
                        {item.specs.color && (
                          <Badge variant="secondary" className="text-xs">
                            {item.specs.color}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        ₹
                        {item.pricePerKg.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                        })}{" "}
                        / kg
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      aria-label="Remove item"
                      data-ocid={`cart.delete_button.${index + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quantity + Total */}
                  <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                    <div className="flex items-center border border-input rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item, -0.5)}
                        className="px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label="Decrease quantity"
                        data-ocid={`cart.qty_decrease.${index + 1}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="number"
                        min="0.1"
                        step="0.1"
                        value={item.quantityKg}
                        onChange={(e) => handleManualQty(item, e.target.value)}
                        className="w-16 text-center text-sm font-medium bg-transparent border-x border-input py-1.5 focus:outline-none text-foreground"
                        data-ocid={`cart.qty_input.${index + 1}`}
                      />
                      <span className="px-2 text-xs text-muted-foreground border-r border-input py-1.5">
                        kg
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item, 0.5)}
                        className="px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label="Increase quantity"
                        data-ocid={`cart.qty_increase.${index + 1}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <span className="font-display font-bold text-primary text-lg">
                        ₹
                        {(item.pricePerKg * item.quantityKg).toLocaleString(
                          "en-IN",
                          { minimumFractionDigits: 2 },
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-5 sticky top-24 space-y-5">
            <h2 className="font-display font-bold text-lg text-foreground">
              Order Summary
            </h2>

            {/* Referral Code */}
            <div className="space-y-2">
              <label
                htmlFor="referral-code-input"
                className="text-sm font-medium text-muted-foreground"
              >
                Referral / Promo Code
              </label>
              {referralCode ? (
                <div className="flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-lg px-3 py-2">
                  <Tag className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm font-semibold text-primary flex-1">
                    {referralCode}
                  </span>
                  <button
                    type="button"
                    onClick={removeReferralCode}
                    className="text-muted-foreground hover:text-destructive text-xs"
                    data-ocid="cart.remove_promo_button"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter code"
                    value={promoInput}
                    onChange={(e) =>
                      setPromoInput(e.target.value.toUpperCase())
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleApplyPromo()}
                    className="font-mono uppercase tracking-wider text-sm"
                    data-ocid="cart.promo_input"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleApplyPromo}
                    disabled={promoLoading || !promoInput.trim()}
                    className="shrink-0"
                    data-ocid="cart.apply_promo_button"
                  >
                    {promoLoading ? "..." : "Apply"}
                  </Button>
                </div>
              )}
            </div>

            <Separator />

            {/* Price Breakdown */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Subtotal ({totalKg.toFixed(2)} kg)
                </span>
                <span className="text-foreground font-medium">
                  ₹
                  {subtotal.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-primary">Discount</span>
                  <span className="text-primary font-medium">
                    -₹
                    {discountAmount.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-muted-foreground">
                  Calculated at checkout
                </span>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between items-baseline">
              <span className="font-display font-bold text-foreground">
                Total
              </span>
              <div className="text-right">
                <div className="font-display font-bold text-2xl text-primary">
                  ₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </div>
                <div className="text-xs text-muted-foreground">
                  {totalKg.toFixed(2)} kg
                </div>
              </div>
            </div>

            <Button
              type="button"
              className="w-full gap-2 text-base h-12"
              onClick={handleProceedCheckout}
              data-ocid="cart.checkout_button"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Link to="/products">
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                data-ocid="cart.continue_shopping_button"
              >
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
