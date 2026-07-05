import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrder } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import { useParams } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Download, Printer, QrCode } from "lucide-react";
// QR code is rendered via qr-code extension — see platform extension skill for integration

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);
}

export default function InvoicePage() {
  const params = useParams({ strict: false });
  const orderId = (params as { orderId?: string }).orderId
    ? BigInt((params as { orderId: string }).orderId)
    : null;
  const { user } = useAuthStore();
  const { data: orderData, isLoading } = useOrder(orderId);

  if (isLoading) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Order not found.</p>
        <Link to="/account/orders">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Orders
          </Button>
        </Link>
      </div>
    );
  }

  const subtotal = orderData.totalPrice - orderData.discountAmount;
  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const grandTotal = subtotal + cgst + sgst;

  return (
    <div
      className="container max-w-4xl mx-auto px-4 py-8"
      data-ocid="invoice.page"
    >
      {/* Actions bar */}
      <div className="flex items-center justify-between mb-6 print:hidden">
        <Link to="/account/orders">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Orders
          </Button>
        </Link>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            data-ocid="invoice.print_button"
          >
            <Printer className="h-4 w-4 mr-2" /> Print
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => window.print()}
            data-ocid="invoice.download_button"
          >
            <Download className="h-4 w-4 mr-2" /> Download PDF
          </Button>
        </div>
      </div>

      {/* Invoice body */}
      <div
        className="bg-card border border-border rounded-xl shadow-sm p-8 space-y-8"
        id="invoice-print-area"
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display font-black text-2xl tracking-tight text-foreground">
              DHRUV MONOFIL
            </h1>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">
              BY BRAHMANI CREATION
            </p>
            <div className="mt-3 space-y-0.5 text-sm text-muted-foreground">
              <p>Industrial Sector-4, Diamond Park,</p>
              <p>Surat, Gujarat – 395006</p>
              <p className="mt-1">
                <span className="font-medium text-foreground">GSTI:</span>{" "}
                24AOTPD7444JZL
              </p>
              <p>
                <span className="font-medium text-foreground">Email:</span>{" "}
                dhruvmonofil@gmail.com
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
              Official Statement
            </p>
            <h2 className="text-3xl font-light tracking-widest text-foreground">
              TAX INVOICE
            </h2>
            <span className="inline-block mt-2 border border-green-600 text-green-700 bg-green-50 text-xs font-bold px-3 py-1 uppercase tracking-wide">
              AUTHENTICATED DIGITAL RECORD
            </span>
            <div className="mt-3 text-sm text-muted-foreground space-y-0.5">
              <p>
                <span className="font-medium text-foreground">Invoice:</span>{" "}
                #DM-{orderData.id.toString()}
              </p>
              <p>
                <span className="font-medium text-foreground">Date:</span>{" "}
                {formatDate(orderData.createdAt)}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Billing / Tracking grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider border-b border-foreground pb-1 mb-2">
              Corporate Office
            </p>
            <p className="font-bold">Dhruv Monofil</p>
            <p className="text-muted-foreground">Diamond Park, Surat 395006</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider border-b border-foreground pb-1 mb-2">
              Billing & Shipping To
            </p>
            <p className="font-bold">{orderData.shippingAddress.name}</p>
            <p className="text-muted-foreground">
              {orderData.shippingAddress.line1}
            </p>
            <p className="text-muted-foreground">
              {orderData.shippingAddress.city},{" "}
              {orderData.shippingAddress.state} –{" "}
              {orderData.shippingAddress.pincode}
            </p>
            <p className="mt-1 text-muted-foreground">
              Mobile: {orderData.shippingAddress.phone}
            </p>
            {user?.email && (
              <p className="text-muted-foreground">Email: {user.email}</p>
            )}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider border-b border-foreground pb-1 mb-2">
              Tracking & Parameters
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Order ID:</span>{" "}
              ORD-{orderData.id.toString()}
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Tracking:</span>{" "}
              {orderData.trackingId ?? "Pending"}
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Payment:</span>{" "}
              {orderData.paymentMethod.__kind__}
            </p>
          </div>
        </div>

        {/* Line items */}
        <div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-foreground">
                <th className="text-left py-2 text-xs uppercase tracking-wide">
                  Idx
                </th>
                <th className="text-left py-2 text-xs uppercase tracking-wide">
                  Description
                </th>
                <th className="text-center py-2 text-xs uppercase tracking-wide">
                  HSN
                </th>
                <th className="text-right py-2 text-xs uppercase tracking-wide">
                  Rate
                </th>
                <th className="text-center py-2 text-xs uppercase tracking-wide">
                  Qty
                </th>
                <th className="text-right py-2 text-xs uppercase tracking-wide">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {orderData.items.map((item, i) => (
                <tr
                  key={item.productId.toString()}
                  className="border-b border-border"
                  data-ocid={`invoice.item.${i + 1}`}
                >
                  <td className="py-3 text-muted-foreground text-center">
                    {String(i + 1).padStart(2, "0")}
                  </td>
                  <td className="py-3 font-medium">{item.productName}</td>
                  <td className="py-3 text-center text-muted-foreground">
                    54041100
                  </td>
                  <td className="py-3 text-right">
                    {formatCurrency(item.pricePerKg)}/kg
                  </td>
                  <td className="py-3 text-center">{item.quantityKg}kg</td>
                  <td className="py-3 text-right font-medium">
                    {formatCurrency(item.pricePerKg * item.quantityKg)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary + QR */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* QR Code placeholder — rendered via qr-code platform extension */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-[130px] h-[130px] border-2 border-black flex flex-col items-center justify-center bg-white gap-2 qr-placeholder">
              <QrCode className="h-14 w-14 text-black" />
              <span className="text-[8px] font-bold text-black text-center leading-tight px-1">
                SCAN HERE
              </span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-center text-black">
              SCAN HERE FOR DETAILS
            </p>
          </div>

          {/* Financial summary */}
          <div className="flex-1">
            <table className="w-full text-sm">
              <tbody>
                <tr>
                  <td className="py-1.5 text-muted-foreground">
                    Taxable Subtotal:
                  </td>
                  <td className="py-1.5 text-right font-bold">
                    {formatCurrency(subtotal)}
                  </td>
                </tr>
                <tr>
                  <td className="py-1.5 text-muted-foreground">
                    Central GST (9%):
                  </td>
                  <td className="py-1.5 text-right">{formatCurrency(cgst)}</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-muted-foreground">
                    State GST (9%):
                  </td>
                  <td className="py-1.5 text-right">{formatCurrency(sgst)}</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-muted-foreground">
                    Freight & Logistics:
                  </td>
                  <td className="py-1.5 text-right font-bold text-green-600">
                    FREE / GRANTED
                  </td>
                </tr>
                {orderData.discountAmount > 0 && (
                  <tr>
                    <td className="py-1.5 text-muted-foreground">
                      Discount Applied:
                    </td>
                    <td className="py-1.5 text-right text-green-600">
                      -{formatCurrency(orderData.discountAmount)}
                    </td>
                  </tr>
                )}
                <tr className="border-t border-foreground">
                  <td className="pt-4 text-lg font-bold text-foreground">
                    Grand Total:
                  </td>
                  <td className="pt-4 text-right text-lg font-bold text-foreground">
                    {formatCurrency(grandTotal)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Declarations */}
        <div className="border-l-4 border-foreground pl-4 text-xs text-muted-foreground space-y-1">
          <p className="font-bold uppercase tracking-wide text-foreground mb-1">
            Declarations & Standard Terms
          </p>
          <p>
            1. All items supplied are subject to strict commercial quality
            controls under manufacturing guidelines of{" "}
            <strong>Dhruv Monofil</strong>.
          </p>
          <p>
            2. Commercial distribution and taxation are authorized strictly
            under GSTI: <strong>24AOTPD7444JZL</strong>.
          </p>
          <p>
            3. This document constitutes an authenticated, computer-generated
            transaction record requiring no physical signature.
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-border pt-4 text-center text-xs text-muted-foreground">
          Thank you for choosing{" "}
          <strong>DHRUV MONOFIL BY BRAHMANI CREATION</strong>
        </div>
      </div>
    </div>
  );
}
