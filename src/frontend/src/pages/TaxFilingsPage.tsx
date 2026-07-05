import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useTaxSummary } from "@/hooks/useQueries";
import { Calendar, Download, FileText } from "lucide-react";
import { useState } from "react";

function formatCurrency(val: bigint): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(Number(val));
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN");
}

function getQuickRange(kind: "month" | "lastMonth" | "quarter") {
  const now = new Date();
  if (kind === "month") {
    const from = new Date(now.getFullYear(), now.getMonth(), 1);
    return {
      from: from.getTime(),
      to: now.getTime(),
      fromStr: from.toISOString().slice(0, 10),
      toStr: now.toISOString().slice(0, 10),
    };
  }
  if (kind === "lastMonth") {
    const from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const to = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    return {
      from: from.getTime(),
      to: to.getTime(),
      fromStr: from.toISOString().slice(0, 10),
      toStr: to.toISOString().slice(0, 10),
    };
  }
  // quarter
  const qStart = new Date(
    now.getFullYear(),
    Math.floor(now.getMonth() / 3) * 3,
    1,
  );
  return {
    from: qStart.getTime(),
    to: now.getTime(),
    fromStr: qStart.toISOString().slice(0, 10),
    toStr: now.toISOString().slice(0, 10),
  };
}

export default function TaxFilingsPage() {
  const now = Date.now();
  const firstOfMonth = new Date();
  firstOfMonth.setDate(1);
  firstOfMonth.setHours(0, 0, 0, 0);

  const [fromTs, setFromTs] = useState(firstOfMonth.getTime());
  const [toTs, setToTs] = useState(now);
  const [fromStr, setFromStr] = useState(
    firstOfMonth.toISOString().slice(0, 10),
  );
  const [toStr, setToStr] = useState(new Date().toISOString().slice(0, 10));
  const [submitted, setSubmitted] = useState(true);

  const { data, isLoading } = useTaxSummary(
    submitted ? fromTs * 1_000_000 : 0,
    submitted ? toTs * 1_000_000 : 0,
  );

  return (
    <div
      className="container max-w-4xl mx-auto px-4 py-10 space-y-8"
      data-ocid="tax_filings.page"
    >
      <style>
        {"@media print { .no-print { display: none !important; } }"}
      </style>
      {/* Print-only header */}
      <div className="hidden print:block mb-6 border-b border-black pb-4">
        <h2 className="text-xl font-bold">
          DHRUV MONOFIL BY BRAHMANI CREATION
        </h2>
        <p className="text-sm">GSTI: 24AOTPD7444JZL</p>
        <p className="text-sm">
          Industrial Sector-4, Diamond Park, Surat, Gujarat – 395006
        </p>
        <p className="text-sm">Email: dhruvmonofil@gmail.com</p>
        <p className="text-sm mt-2">
          Statement Period: {fromStr} to {toStr}
        </p>
      </div>
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          B2B Tax Ledger &amp; GST Filing Portal
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          View and export your GST tax summary for any date range.
        </p>
      </div>

      {/* Date range selector */}
      <div className="bg-card border border-border rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Calendar className="h-4 w-4 text-primary" />
          Select Date Range
        </div>
        {/* Quick filter buttons */}
        <div
          className="flex flex-wrap gap-2 no-print"
          data-ocid="tax_filings.quick_filters"
        >
          {[
            { label: "Current Month", kind: "month" as const },
            { label: "Last Month", kind: "lastMonth" as const },
            { label: "Current Quarter", kind: "quarter" as const },
          ].map(({ label, kind }) => (
            <Button
              key={kind}
              type="button"
              variant="outline"
              size="sm"
              data-ocid={`tax_filings.quick_filter.${kind}`}
              onClick={() => {
                const r = getQuickRange(kind);
                setFromTs(r.from);
                setToTs(r.to);
                setFromStr(r.fromStr);
                setToStr(r.toStr);
                setSubmitted(true);
              }}
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-4 no-print">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="from-date">From</Label>
            <Input
              id="from-date"
              type="date"
              value={fromStr}
              onChange={(e) => {
                setFromStr(e.target.value);
                setFromTs(new Date(e.target.value).getTime());
              }}
              data-ocid="tax_filings.from_date_input"
            />
          </div>
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="to-date">To</Label>
            <Input
              id="to-date"
              type="date"
              value={toStr}
              onChange={(e) => {
                setToStr(e.target.value);
                setToTs(new Date(e.target.value).getTime());
              }}
              data-ocid="tax_filings.to_date_input"
            />
          </div>
          <div className="flex items-end">
            <Button
              type="button"
              onClick={() => setSubmitted(true)}
              data-ocid="tax_filings.generate_button"
            >
              Generate Report
            </Button>
          </div>
        </div>
      </div>

      {/* Results */}
      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      )}

      {data && !isLoading && (
        <div className="space-y-6">
          {/* Summary cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Orders", value: data.orderCount.toString() },
              {
                label: "Taxable Amount",
                value: formatCurrency(data.totalTaxableAmount),
              },
              {
                label: "Total CGST (9%)",
                value: formatCurrency(data.totalCGST),
              },
              {
                label: "Total SGST (9%)",
                value: formatCurrency(data.totalSGST),
              },
              {
                label: "Grand Tax Total",
                value: formatCurrency(data.totalCGST + data.totalSGST),
              },
            ].map((card) => (
              <div
                key={card.label}
                className="bg-card border border-border rounded-lg p-4"
              >
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {card.label}
                </p>
                <p className="text-lg font-bold text-foreground mt-1">
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          {/* Line items table */}
          {data.orders.length > 0 ? (
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left px-4 py-3 text-xs uppercase tracking-wide">
                      Order ID
                    </th>
                    <th className="text-left px-4 py-3 text-xs uppercase tracking-wide">
                      Date
                    </th>
                    <th className="text-right px-4 py-3 text-xs uppercase tracking-wide">
                      Taxable
                    </th>
                    <th className="text-right px-4 py-3 text-xs uppercase tracking-wide">
                      CGST
                    </th>
                    <th className="text-right px-4 py-3 text-xs uppercase tracking-wide">
                      SGST
                    </th>
                    <th className="text-right px-4 py-3 text-xs uppercase tracking-wide">
                      Total Tax
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.orders.map((line, i) => (
                    <tr
                      key={line.orderId}
                      className="border-t border-border hover:bg-muted/30 transition-colors"
                      data-ocid={`tax_filings.row.${i + 1}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs">
                        {line.orderId}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {formatDate(line.date)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {formatCurrency(line.taxableAmount)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {formatCurrency(line.cgst)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {formatCurrency(line.sgst)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold">
                        {formatCurrency(line.totalTax)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div
              className="bg-card border border-border rounded-xl p-12 text-center"
              data-ocid="tax_filings.empty_state"
            >
              <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">
                No tax records found for this date range.
              </p>
            </div>
          )}

          <Button
            type="button"
            variant="outline"
            className="gap-2 no-print"
            onClick={() => window.print()}
            data-ocid="tax_filings.export_button"
          >
            <Download className="h-4 w-4" /> Export Financial Statement
          </Button>
        </div>
      )}
    </div>
  );
}
