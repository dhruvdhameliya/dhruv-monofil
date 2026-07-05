import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Order } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import JsBarcode from "jsbarcode";
import { ArrowLeft, Printer } from "lucide-react";
import { useEffect, useRef } from "react";

export default function PackingSlipPage() {
  const params = useParams({ strict: false });
  const orderId = (params as { orderId?: string }).orderId ?? "";
  const { actor, isFetching } = useActor(createActor);
  const barcodeRef = useRef<SVGSVGElement>(null);

  const { data: order, isLoading } = useQuery<Order | null>({
    queryKey: ["packing-slip", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !isFetching && !!orderId,
  });

  useEffect(() => {
    if (!barcodeRef.current || !orderId) return;
    try {
      JsBarcode(barcodeRef.current, orderId, {
        format: "CODE128",
        lineColor: "#000000",
        height: 60,
        width: 2,
        fontSize: 14,
        textAlign: "center",
        displayValue: true,
        margin: 10,
      });
    } catch {
      // Silently ignore invalid barcode values
    }
  }, [orderId]);

  const fmtDate = (ts: bigint) =>
    new Date(Number(ts / 1_000_000n)).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const fmtOrderId = (id: bigint) => `ORD-${String(id).padStart(5, "0")}`;

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Order not found.</p>
        <Link to="/admin/orders">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Orders
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div
      className="max-w-3xl mx-auto px-4 py-8 bg-white text-black"
      data-ocid="packing_slip.page"
    >
      {/* Actions bar — hidden on print */}
      <div className="flex items-center justify-between mb-6 print:hidden">
        <Link to="/admin/orders">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Orders
          </Button>
        </Link>
        <Button
          type="button"
          size="sm"
          onClick={() => window.print()}
          data-ocid="packing_slip.print_button"
        >
          <Printer className="h-4 w-4 mr-2" /> Print Slip
        </Button>
      </div>

      {/* Slip body */}
      <div className="border border-black print:border-0 rounded-lg p-8 space-y-6">
        {/* Logistics banner */}
        <div className="border-y-2 border-black py-3 text-center">
          <p className="font-bold text-xs uppercase tracking-widest text-black">
            DELIVERY CHALLAN &amp; PACKING SLIP &mdash; FOR LOGISTICS PURPOSES
            ONLY &mdash; NO FINANCIAL VALUE
          </p>
        </div>

        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-black text-2xl tracking-tight text-black leading-none">
              DHRUV MONOFIL
            </h1>
            <p className="text-xs uppercase tracking-widest text-gray-500 mt-0.5">
              By Brahmani Creation
            </p>
            <div className="mt-2 text-xs text-gray-600 space-y-0.5">
              <p>Industrial Sector-4, Diamond Park, Surat 395006</p>
              <p>
                <span className="font-semibold text-black">GSTI:</span>{" "}
                24AOTPD7444JZL
              </p>
            </div>
          </div>
          <div className="text-right text-xs">
            <p className="font-bold text-gray-500 uppercase tracking-widest mb-1">
              Packing Slip
            </p>
            <p className="font-bold text-base text-black">
              {fmtOrderId(order.id)}
            </p>
            <p className="text-gray-600 mt-1">
              Date: {fmtDate(order.createdAt)}
            </p>
            <p className="text-gray-600">
              Tracking: {order.trackingId ?? "Pending"}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-black" />

        {/* Ship To */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider border-b-2 border-black pb-1 mb-2">
            Ship To
          </p>
          <div className="text-sm space-y-0.5">
            <p className="font-bold text-black">{order.shippingAddress.name}</p>
            <p className="text-gray-600">{order.shippingAddress.line1}</p>
            {order.shippingAddress.line2 && (
              <p className="text-gray-600">{order.shippingAddress.line2}</p>
            )}
            <p className="text-gray-600">
              {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
              &ndash; {order.shippingAddress.pincode}
            </p>
            <p className="text-gray-600">
              Phone: {order.shippingAddress.phone}
            </p>
          </div>
        </div>

        {/* Items — NO prices, tax, or totals */}
        <div>
          <table
            className="w-full text-sm"
            data-ocid="packing_slip.items_table"
          >
            <thead>
              <tr className="border-b-2 border-black">
                <th className="py-2 text-left text-xs font-bold uppercase tracking-wide w-10">
                  #
                </th>
                <th className="py-2 text-left text-xs font-bold uppercase tracking-wide">
                  Description / Gauge / Specification
                </th>
                <th className="py-2 text-center text-xs font-bold uppercase tracking-wide w-24">
                  HSN Code
                </th>
                <th className="py-2 text-right text-xs font-bold uppercase tracking-wide w-20">
                  Quantity
                </th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, i) => (
                <tr
                  key={item.productId.toString()}
                  className="border-b border-gray-200"
                  data-ocid={`packing_slip.item.${i + 1}`}
                >
                  <td className="py-3 text-gray-500 text-center">
                    {String(i + 1).padStart(2, "0")}
                  </td>
                  <td className="py-3">
                    <p className="font-bold text-black">{item.productName}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Monofilament Yarn
                    </p>
                  </td>
                  <td className="py-3 text-center text-gray-700 font-mono text-xs">
                    54041100
                  </td>
                  <td className="py-3 text-right font-bold font-mono">
                    {item.quantityKg.toFixed(2)} kg
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t-2 border-black">
              <tr>
                <td
                  colSpan={3}
                  className="py-3 text-xs font-bold uppercase tracking-wider text-right pr-4"
                >
                  Total Package Quantity
                </td>
                <td className="py-3 text-right font-bold font-mono">
                  {order.totalKg.toFixed(2)} kg
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Barcode section — admin-only, visible on slip */}
        <div
          className="flex flex-col items-center gap-2 pt-2"
          data-ocid="packing_slip.barcode_section"
        >
          <svg ref={barcodeRef} id="barcode-svg" className="max-w-full" />
        </div>

        {/* Footer */}
        <div className="border-t border-gray-300 pt-4 text-center text-xs text-gray-500">
          <p>This is a logistics document only. No monetary value indicated.</p>
          <p className="mt-1 font-semibold text-black">
            DHRUV MONOFIL BY BRAHMANI CREATION &mdash; GSTI: 24AOTPD7444JZL
          </p>
        </div>
      </div>
    </div>
  );
}
