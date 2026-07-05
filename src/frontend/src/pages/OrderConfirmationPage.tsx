import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import type { Order } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  MapPin,
  Package,
  QrCode,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function PaymentLabel({ method }: { method: Order["paymentMethod"] }) {
  if (method.__kind__ === "UPI") return <>UPI ({method.UPI})</>;
  if (method.__kind__ === "Stripe") return <>Card Payment (Stripe)</>;
  return <>Bank Transfer</>;
}

export default function OrderConfirmationPage() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };
  const { actor, isFetching } = useActor(createActor);
  const printRef = useRef<HTMLDivElement>(null);

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !isFetching,
    retry: 2,
  });

  const handleDownloadInvoice = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-6">
        <Skeleton className="h-20 w-20 rounded-full mx-auto" />
        <Skeleton className="h-8 w-64 mx-auto" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-muted-foreground">
          Order not found or still processing. Check your orders page.
        </p>
        <Link to="/account/orders">
          <Button variant="outline">View My Orders</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Print styles */}
      <style>{`
        @media print {
          body > *:not(#invoice-printable) { display: none !important; }
          #invoice-printable { display: block !important; position: static !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div
        className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8"
        data-ocid="order_confirmation.page"
      >
        {/* Success Header */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border-4 border-primary/30">
            <CheckCircle2
              className="w-10 h-10 text-primary"
              strokeWidth={1.5}
            />
          </div>
          <motion.h1
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-display font-bold text-3xl text-foreground"
          >
            Order Placed Successfully!
          </motion.h1>
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground"
          >
            Thank you for your order. We'll get it ready for dispatch shortly.
          </motion.p>
        </motion.div>

        {/* Order IDs Panel */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="bg-card border border-border rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center"
        >
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Order ID
            </p>
            <p className="font-display font-bold text-primary text-lg mt-0.5">
              #{order.id.toString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Tracking ID
            </p>
            <p className="font-mono font-semibold text-foreground mt-0.5">
              {order.trackingId ?? "Assigned after dispatch"}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Status
            </p>
            <Badge className="mt-1" variant="secondary">
              {order.status.toString()}
            </Badge>
          </div>
        </motion.div>

        {/* Invoice */}
        <motion.div
          id="invoice-printable"
          ref={printRef}
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-card border border-border rounded-xl overflow-hidden"
        >
          {/* Invoice Header */}
          <div className="bg-primary/10 border-b border-border px-6 py-4 flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-lg text-foreground">
                DHRUV MONOFIL
              </p>
              <p className="text-xs text-muted-foreground">
                BY BRAHMANI CREATION
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Invoice Date</p>
              <p className="text-sm font-medium text-foreground">
                {formatDate(order.createdAt)}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="px-6 py-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">
                    Product
                  </th>
                  <th className="text-right py-2 text-muted-foreground font-medium">
                    Qty (kg)
                  </th>
                  <th className="text-right py-2 text-muted-foreground font-medium">
                    Rate/kg
                  </th>
                  <th className="text-right py-2 text-muted-foreground font-medium">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {order.items.map((item, idx) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: invoice display list
                  <tr key={idx}>
                    <td className="py-2.5 text-foreground font-medium">
                      {item.productName}
                    </td>
                    <td className="py-2.5 text-right text-muted-foreground">
                      {item.quantityKg}
                    </td>
                    <td className="py-2.5 text-right text-muted-foreground">
                      ₹
                      {item.pricePerKg.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                    <td className="py-2.5 text-right font-semibold text-foreground">
                      ₹
                      {(item.pricePerKg * item.quantityKg).toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2 },
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Separator />

          {/* Totals */}
          <div className="px-6 py-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Subtotal ({order.totalKg} kg)
              </span>
              <span className="text-foreground">
                ₹
                {(order.totalPrice + order.discountAmount).toLocaleString(
                  "en-IN",
                  { minimumFractionDigits: 2 },
                )}
              </span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-primary">Discount Applied</span>
                <span className="text-primary">
                  -₹
                  {order.discountAmount.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            )}
            <div className="flex justify-between font-display font-bold text-lg border-t border-border pt-2">
              <span>Total Payable</span>
              <span className="text-primary">
                ₹
                {order.totalPrice.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>

          <Separator />

          {/* Delivery Address */}
          <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Delivery Address
              </p>
              <p className="font-semibold text-foreground text-sm">
                {order.shippingAddress.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {order.shippingAddress.line1}
                {order.shippingAddress.line2
                  ? `, ${order.shippingAddress.line2}`
                  : ""}
                , {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
                {order.shippingAddress.pincode}
              </p>
              <p className="text-sm text-muted-foreground">
                {order.shippingAddress.phone}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Payment
              </p>
              <p className="text-sm text-foreground">
                <PaymentLabel method={order.paymentMethod} />
              </p>
              {order.referralCode && (
                <p className="text-xs text-primary mt-1">
                  Referral: {order.referralCode}
                </p>
              )}
            </div>
          </div>

          {/* QR Code */}
          {order.qrCodeData && (
            <div className="px-6 py-4 border-t border-border flex items-center gap-4">
              <QrCode className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Order QR Data
                </p>
                <p className="font-mono text-xs text-foreground mt-0.5 break-all">
                  {order.qrCodeData}
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-3 justify-center no-print"
        >
          <Button
            type="button"
            variant="outline"
            className="gap-2"
            onClick={handleDownloadInvoice}
            data-ocid="order_confirmation.download_invoice_button"
          >
            <Download className="w-4 h-4" /> Download Invoice
          </Button>
          <Link to="/account/orders/$orderId" params={{ orderId }}>
            <Button
              type="button"
              variant="outline"
              className="gap-2"
              data-ocid="order_confirmation.track_order_button"
            >
              <Package className="w-4 h-4" /> Track Your Order
            </Button>
          </Link>
          <Link to="/">
            <Button
              type="button"
              className="gap-2"
              data-ocid="order_confirmation.continue_shopping_button"
            >
              <ExternalLink className="w-4 h-4" /> Continue Shopping
            </Button>
          </Link>
        </motion.div>
      </div>
    </>
  );
}
