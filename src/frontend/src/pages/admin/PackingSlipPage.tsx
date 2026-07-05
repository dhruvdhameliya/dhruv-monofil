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

function fmt(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PackingSlipPage() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };
  const { actor, isFetching } = useActor(createActor);
  const barcodeRef = useRef<SVGSVGElement>(null);

  const { data: order, isLoading } = useQuery<Order | null>({
    queryKey: ["admin", "order", orderId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(BigInt(orderId));
    },
    enabled: !!actor && !isFetching && !!orderId,
  });

  const barcodeValue = order?.trackingId || order?.id?.toString() || orderId;

  useEffect(() => {
    if (!barcodeRef.current || !barcodeValue) return;
    try {
      JsBarcode(barcodeRef.current, barcodeValue, {
        format: "CODE128",
        lineColor: "#000000",
        width: 2,
        height: 60,
        displayValue: true,
        fontSize: 14,
        fontOptions: "",
        font: "Inter",
        textAlign: "center",
        margin: 8,
      });
    } catch {
      /* pending order id – skip */
    }
  }, [barcodeValue]);

  return (
    <div className="min-h-screen bg-background" data-ocid="packing_slip.page">
      {/* Toolbar — hidden on print */}
      <div className="print:hidden bg-card border-b border-border px-6 py-4 flex items-center justify-between gap-4">
        <Link
          to="/admin/orders/$orderId"
          params={{ orderId }}
          data-ocid="packing_slip.back_link"
        >
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Order
          </Button>
        </Link>
        <Button
          size="sm"
          onClick={() => window.print()}
          data-ocid="packing_slip.print_button"
        >
          <Printer className="h-4 w-4 mr-2" /> Print Packing Slip
        </Button>
      </div>

      {/* Slip body */}
      <div className="max-w-[210mm] mx-auto px-8 py-10">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-48 w-full" />
          </div>
        ) : !order ? (
          <div className="text-center py-20 text-muted-foreground">
            Order not found.
          </div>
        ) : (
          <>
            {/* Challan banner */}
            <div className="border-2 border-black text-center py-2 mb-6">
              <p className="font-bold text-xs tracking-widest uppercase">
                DELIVERY CHALLAN &amp; PACKING SLIP — FOR LOGISTICS PURPOSES
                ONLY — NO FINANCIAL VALUE
              </p>
            </div>

            {/* Header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <p className="text-2xl font-extrabold tracking-wide text-foreground">
                  DHRUV MONOFIL
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">
                  By Brahmani Creation
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Industrial Sector-4, Diamond Park, Surat, Gujarat – 395006
                </p>
                <p className="text-xs text-muted-foreground">
                  GSTI: 24AOTPD7444JZL
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                  Packing Slip
                </p>
                <p className="text-lg font-bold text-foreground">#{orderId}</p>
                <p className="text-xs text-muted-foreground">
                  {fmt(order.createdAt)}
                </p>
              </div>
            </div>

            {/* Delivery & Tracking info */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider border-b-2 border-black pb-1 mb-2">
                  Ship To
                </p>
                {order.shippingAddress ? (
                  <div className="text-sm text-foreground space-y-0.5">
                    <p className="font-semibold">
                      {order.shippingAddress.name}
                    </p>
                    <p>{order.shippingAddress.line1}</p>
                    {order.shippingAddress.line2 && (
                      <p>{order.shippingAddress.line2}</p>
                    )}
                    <p>
                      {order.shippingAddress.city},{" "}
                      {order.shippingAddress.state} –{" "}
                      {order.shippingAddress.pincode}
                    </p>
                    <p className="text-muted-foreground">
                      {order.shippingAddress.phone}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No shipping address
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider border-b-2 border-black pb-1 mb-2">
                  Tracking & Logistics
                </p>
                <div className="text-sm space-y-1">
                  <div>
                    <span className="text-muted-foreground">Order ID: </span>
                    <span className="font-semibold">#{orderId}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Tracking ID: </span>
                    <span className="font-semibold">
                      {order.trackingId || "—"}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Courier: </span>
                    <span className="font-semibold">Delhivery Corporate</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Line items — NO financial columns */}
            <table
              className="w-full border-collapse mb-8 text-sm"
              data-ocid="packing_slip.items_table"
            >
              <thead>
                <tr className="border-b-2 border-black">
                  <th className="py-2 px-2 text-left text-xs font-bold uppercase tracking-wide w-12">
                    #
                  </th>
                  <th className="py-2 px-2 text-left text-xs font-bold uppercase tracking-wide">
                    Description
                  </th>
                  <th className="py-2 px-2 text-center text-xs font-bold uppercase tracking-wide w-24">
                    HSN Code
                  </th>
                  <th className="py-2 px-2 text-center text-xs font-bold uppercase tracking-wide w-20">
                    Qty
                  </th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, i) => (
                  <tr
                    key={item.productId || item.productName || String(i)}
                    className="border-b border-border"
                    data-ocid={`packing_slip.item.${i + 1}`}
                  >
                    <td className="py-3 px-2 text-center text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </td>
                    <td className="py-3 px-2">
                      <p className="font-semibold text-foreground">
                        {item.productName}
                      </p>
                    </td>
                    <td className="py-3 px-2 text-center text-muted-foreground">
                      —
                    </td>
                    <td className="py-3 px-2 text-center font-semibold text-foreground">
                      {Number(item.quantityKg)} kg
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total packages summary */}
            <div className="flex justify-end mb-8">
              <div className="border border-black px-4 py-2 text-sm">
                <span className="font-semibold text-muted-foreground">
                  Total Package Qty:{" "}
                </span>
                <span className="font-bold text-foreground">
                  {order.items
                    .reduce((s, it) => s + Number(it.quantityKg), 0)
                    .toFixed(2)}{" "}
                  kg
                </span>
              </div>
            </div>

            {/* Barcode */}
            <div
              className="flex flex-col items-center gap-1 mb-8"
              data-ocid="packing_slip.barcode"
            >
              <svg ref={barcodeRef} className="max-w-xs" />
            </div>

            {/* Declaration footer */}
            <div className="border-l-4 border-black pl-3 text-xs text-muted-foreground mb-8 leading-relaxed">
              <p className="font-bold text-foreground uppercase tracking-wide mb-1">
                Declarations
              </p>
              <p>
                1. This document is a packing slip only. No financial value is
                represented herein.
              </p>
              <p>
                2. All goods are subject to quality standards of Dhruv Monofil
                under GSTI: 24AOTPD7444JZL.
              </p>
              <p>
                3. This is a computer-generated document requiring no physical
                signature.
              </p>
            </div>

            <div className="border-t border-border pt-4 text-center text-xs text-muted-foreground">
              Thank you for choosing{" "}
              <strong>DHRUV MONOFIL BY BRAHMANI CREATION</strong>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
