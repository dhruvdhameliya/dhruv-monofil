import { createActor } from "@/backend";
import { OrderStatus } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import type { Order } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import { format } from "date-fns";
import JsBarcode from "jsbarcode";
import {
  ArrowLeft,
  CheckCircle,
  CreditCard,
  Loader2,
  MapPin,
  Package,
  Printer,
  QrCode,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const STATUS_OPTS = [
  { value: OrderStatus.Pending, label: "Pending" },
  { value: OrderStatus.Confirmed, label: "Confirmed" },
  { value: OrderStatus.Shipped, label: "Shipped" },
  { value: OrderStatus.Delivered, label: "Delivered" },
  { value: OrderStatus.Cancelled, label: "Cancelled" },
];

const STATUS_CLASS: Record<OrderStatus, string> = {
  [OrderStatus.Pending]: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  [OrderStatus.Confirmed]: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  [OrderStatus.Shipped]:
    "bg-violet-500/10 text-violet-600 border-violet-500/20",
  [OrderStatus.Delivered]:
    "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  [OrderStatus.Cancelled]:
    "bg-destructive/10 text-destructive border-destructive/20",
  [OrderStatus.CanceledByCustomer]:
    "bg-orange-500/10 text-orange-600 border-orange-500/20",
};

export default function AdminOrderDetailPage() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };
  const { actor, isFetching } = useActor(createActor);
  const qc = useQueryClient();
  const [newStatus, setNewStatus] = useState("");
  const [trackingInput, setTrackingInput] = useState("");
  const barcodeRef = useRef<HTMLCanvasElement>(null);

  const { data: order, isLoading } = useQuery<Order | null>({
    queryKey: ["admin", "order", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !isFetching && !!orderId,
  });

  const trackingValue = trackingInput || order?.trackingId || "";

  useEffect(() => {
    if (!barcodeRef.current || !trackingValue) return;
    try {
      JsBarcode(barcodeRef.current, trackingValue, {
        format: "CODE128",
        width: 2,
        height: 60,
        displayValue: true,
        fontSize: 12,
        margin: 8,
      });
    } catch {
      // silently ignore invalid barcode values
    }
  }, [trackingValue]);

  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !order) throw new Error("No actor");
      const statusKind =
        (order.status as unknown as { __kind__: string }).__kind__ ??
        String(order.status);
      const status = (newStatus || statusKind) as OrderStatus;
      const tracking = trackingInput || order.trackingId || null;
      const r = await actor.updateOrderStatus(order.id, status, tracking);
      if (r.__kind__ === "err") throw new Error(r.err);
    },
    onSuccess: () => {
      toast.success("Order updated successfully");
      qc.invalidateQueries({ queryKey: ["admin", "order", orderId] });
      qc.invalidateQueries({ queryKey: ["admin", "all-orders"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const fmtCurrency = (v: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(v);

  const fmtDate = (ts: bigint) =>
    format(new Date(Number(ts / 1_000_000n)), "dd MMM yyyy, hh:mm a");
  const fmtOrderId = (id: bigint) => `#${String(id).padStart(5, "0")}`;

  const paymentLabel = (pm: Order["paymentMethod"]) => {
    if (pm.__kind__ === "UPI") return `UPI: ${pm.UPI}`;
    if (pm.__kind__ === "BankTransfer") return "Bank Transfer";
    return "Card";
  };

  const printInvoice = () => window.print();

  if (isLoading) {
    return (
      <div className="space-y-4 max-w-4xl">
        {Array.from({ length: 8 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
          <Skeleton key={i} className="h-12 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
        <Package className="h-12 w-12 mb-3 opacity-30" />
        <p className="font-medium">Order not found</p>
        <Link to="/admin/orders" className="mt-3">
          <Button variant="outline" size="sm" className="gap-2">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Orders
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl" data-ocid="admin_order_detail.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to="/admin/orders">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground"
              data-ocid="admin_order_detail.back_link"
            >
              <ArrowLeft className="h-4 w-4" /> Orders
            </Button>
          </Link>
          <Separator orientation="vertical" className="h-5" />
          <h1 className="font-display text-xl font-bold text-foreground">
            {fmtOrderId(order.id)}
          </h1>
          <Badge
            variant="outline"
            className={`text-xs font-medium ${STATUS_CLASS[(order.status as unknown as { __kind__: OrderStatus }).__kind__ ?? (order.status as unknown as OrderStatus)]}`}
          >
            {(order.status as unknown as { __kind__: string }).__kind__ ??
              String(order.status)}
          </Badge>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 text-xs"
          onClick={printInvoice}
          data-ocid="admin_order_detail.print_button"
        >
          <Printer className="h-3.5 w-3.5" /> Print Invoice
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-2 text-xs"
          onClick={() =>
            window.open(`/admin/orders/${orderId}/packing-slip`, "_blank")
          }
          data-ocid="admin_order_detail.packing_slip_button"
        >
          <Package className="h-3.5 w-3.5" /> Packing Slip
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Left column — 2/3 */}
        <div className="lg:col-span-2 space-y-5">
          {/* Status update */}
          <section
            className="bg-card border border-border rounded-xl p-5"
            data-ocid="admin_order_detail.status_section"
          >
            <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-4">
              Update Order Status
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 space-y-1.5">
                <Label className="text-xs">Status</Label>
                <Select
                  value={
                    newStatus ||
                    ((order.status as unknown as { __kind__: string })
                      .__kind__ ??
                      String(order.status))
                  }
                  onValueChange={setNewStatus}
                  data-ocid="admin_order_detail.status_select"
                >
                  <SelectTrigger
                    className="h-9"
                    data-ocid="admin_order_detail.status_select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1 space-y-1.5">
                <Label className="text-xs">Tracking ID</Label>
                <Input
                  value={trackingInput || order.trackingId || ""}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter tracking ID"
                  className="h-9 font-mono text-xs"
                  data-ocid="admin_order_detail.tracking_input"
                />
              </div>
              <div className="flex items-end">
                <Button
                  className="h-9 gap-2 text-xs font-semibold"
                  onClick={() => updateMutation.mutate()}
                  disabled={updateMutation.isPending}
                  data-ocid="admin_order_detail.update_button"
                >
                  {updateMutation.isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <CheckCircle className="h-3.5 w-3.5" />
                  )}
                  Update
                </Button>
              </div>
            </div>
          </section>

          {/* Items table */}
          <section className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-border">
              <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Order Items
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    {["Product", "Qty (kg)", "Price/kg", "Total"].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {order.items.map((item, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable positional index
                    <tr key={i} data-ocid={`admin_order_detail.item.${i + 1}`}>
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground text-xs">
                          {item.productName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ID: {String(item.productId)}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold">
                        {item.quantityKg.toFixed(2)} kg
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {fmtCurrency(item.pricePerKg)}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-bold text-foreground">
                        {fmtCurrency(item.pricePerKg * item.quantityKg)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-border bg-muted/20">
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-3 text-xs font-semibold text-right text-muted-foreground uppercase tracking-wider"
                    >
                      Subtotal
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-foreground text-sm">
                      {fmtCurrency(order.totalPrice + order.discountAmount)}
                    </td>
                  </tr>
                  {order.discountAmount > 0 && (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-4 py-2 text-xs text-right text-emerald-600 font-medium"
                      >
                        Referral Discount{" "}
                        {order.referralCode && `(${order.referralCode})`}
                      </td>
                      <td className="px-4 py-2 font-mono text-emerald-600 text-xs font-semibold">
                        -{fmtCurrency(order.discountAmount)}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-3 text-xs font-bold text-right text-foreground uppercase tracking-wider"
                    >
                      Total
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-foreground text-base text-primary">
                      {fmtCurrency(order.totalPrice)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>

          {/* Invoice */}
          <section className="bg-card border border-border rounded-xl p-5 print:block">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                Invoice Preview
              </h2>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 text-xs"
                onClick={printInvoice}
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </Button>
            </div>
            <div className="border border-border rounded-lg p-6 bg-background text-xs space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-display font-bold text-base text-foreground">
                    DHRUV MONOFIL
                  </p>
                  <p className="text-muted-foreground">By Brahmani Creation</p>
                  <p className="text-muted-foreground mt-1">
                    dhruvmonofil@gmail.com
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">INVOICE</p>
                  <p className="font-mono text-muted-foreground">
                    {fmtOrderId(order.id)}
                  </p>
                  <p className="text-muted-foreground mt-1">
                    {fmtDate(order.createdAt)}
                  </p>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold text-foreground mb-1">Bill To:</p>
                  <p>{order.shippingAddress.name}</p>
                  <p className="text-muted-foreground">
                    {order.shippingAddress.line1}
                  </p>
                  {order.shippingAddress.line2 && (
                    <p className="text-muted-foreground">
                      {order.shippingAddress.line2}
                    </p>
                  )}
                  <p className="text-muted-foreground">
                    {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                    - {order.shippingAddress.pincode}
                  </p>
                  <p className="text-muted-foreground">
                    {order.shippingAddress.phone}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground mb-1">Payment:</p>
                  <p className="text-muted-foreground">
                    {paymentLabel(order.paymentMethod)}
                  </p>
                  {order.trackingId && (
                    <p className="mt-2 font-mono text-foreground">
                      Tracking: {order.trackingId}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right column — 1/3 */}
        <div className="space-y-5">
          {/* Customer info */}
          <section className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Delivery Address
            </h2>
            <div className="text-sm space-y-0.5">
              <p className="font-semibold text-foreground">
                {order.shippingAddress.name}
              </p>
              <p className="text-muted-foreground">
                {order.shippingAddress.line1}
              </p>
              {order.shippingAddress.line2 && (
                <p className="text-muted-foreground">
                  {order.shippingAddress.line2}
                </p>
              )}
              <p className="text-muted-foreground">
                {order.shippingAddress.city}, {order.shippingAddress.state}
              </p>
              <p className="text-muted-foreground">
                PIN: {order.shippingAddress.pincode}
              </p>
              <p className="text-foreground font-medium mt-1">
                {order.shippingAddress.phone}
              </p>
            </div>
          </section>

          {/* Payment */}
          <section className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <CreditCard className="h-3.5 w-3.5" /> Payment
            </h2>
            <p className="text-sm font-medium text-foreground">
              {paymentLabel(order.paymentMethod)}
            </p>
            {order.referralCode && (
              <div className="mt-2 p-2 rounded bg-emerald-500/5 border border-emerald-500/20">
                <p className="text-xs text-emerald-600 font-mono">
                  Code: {order.referralCode}
                </p>
                <p className="text-xs text-emerald-600">
                  Saved: {fmtCurrency(order.discountAmount)}
                </p>
              </div>
            )}
          </section>

          {/* Timeline */}
          <section className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" /> Order Timeline
            </h2>
            <div className="space-y-3">
              {(
                [
                  OrderStatus.Pending,
                  OrderStatus.Confirmed,
                  OrderStatus.Shipped,
                  OrderStatus.Delivered,
                ] as OrderStatus[]
              ).map((s) => {
                const statusOrder = [
                  OrderStatus.Pending,
                  OrderStatus.Confirmed,
                  OrderStatus.Shipped,
                  OrderStatus.Delivered,
                ];
                const currentKind = ((
                  order.status as unknown as { __kind__: string }
                ).__kind__ ?? String(order.status)) as OrderStatus;
                const currentIndex = statusOrder.indexOf(currentKind);
                const stepIndex = statusOrder.indexOf(s);
                const isDone = stepIndex <= currentIndex;
                return (
                  <div
                    key={s}
                    className={`flex items-center gap-2.5 text-xs ${
                      isDone ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isDone ? "bg-primary" : "bg-muted border border-border"
                      }`}
                    >
                      {isDone && (
                        <CheckCircle className="h-3 w-3 text-primary-foreground" />
                      )}
                    </div>
                    <span className={isDone ? "font-medium" : ""}>{s}</span>
                    {s ===
                      ((order.status as unknown as { __kind__: string })
                        .__kind__ ?? String(order.status)) && (
                      <Badge
                        variant="outline"
                        className="text-[9px] px-1 ml-auto bg-primary/10 text-primary border-primary/20"
                      >
                        Current
                      </Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Customer Identity (for cancelled orders) */}
          <section className="bg-card border border-border rounded-xl p-5">
            <h2 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3">
              Customer Identity
            </h2>
            <div className="space-y-1.5 text-sm">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Account ID
                </p>
                <p className="font-mono text-xs text-foreground break-all mt-0.5">
                  {String(order.customerId)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Phone
                </p>
                <p className="text-xs text-foreground mt-0.5">
                  {order.shippingAddress.phone}
                </p>
              </div>
            </div>
          </section>

          {/* Barcode */}
          {trackingValue && (
            <section
              className="bg-card border border-border rounded-xl p-5 text-center"
              data-ocid="admin_order_detail.barcode_section"
            >
              <h2 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3">
                Order Barcode
              </h2>
              <div className="bg-background rounded-lg p-3 inline-block border border-border">
                <canvas ref={barcodeRef} className="max-w-full" />
              </div>
              <p className="text-xs text-muted-foreground mt-2 font-mono">
                {trackingValue}
              </p>
            </section>
          )}

          {/* QR Code */}
          {order.qrCodeData && (
            <section
              className="bg-card border border-border rounded-xl p-5 text-center"
              data-ocid="admin_order_detail.qr_section"
            >
              <h2 className="font-display font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-3 flex items-center justify-center gap-1.5">
                <QrCode className="h-3.5 w-3.5" /> Order QR Code
              </h2>
              <div className="bg-muted rounded-lg p-4 inline-block">
                <img
                  src={order.qrCodeData}
                  alt="Order QR"
                  className="w-24 h-24"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Order ID: {fmtOrderId(order.id)}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 w-full gap-2 text-xs"
                onClick={printInvoice}
              >
                <Printer className="h-3 w-3" /> Print Barcode
              </Button>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
