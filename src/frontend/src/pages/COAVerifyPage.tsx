import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCOAByBatchNo } from "@/hooks/useQueries";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Download,
  Search,
} from "lucide-react";
import { useState } from "react";

export default function COAVerifyPage() {
  const [batchInput, setBatchInput] = useState("");
  const [searchBatch, setSearchBatch] = useState("");
  const { data: coa, isLoading } = useCOAByBatchNo(searchBatch);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchBatch(batchInput.trim());
  };

  return (
    <div
      className="container max-w-2xl mx-auto px-4 py-10 space-y-8"
      data-ocid="coa_verify.page"
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Certificate of Authenticity Verification
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Enter the batch number printed on your Dhruv Monofil spool label to
          instantly verify its material authenticity and download your
          certificate.
        </p>
      </div>

      {/* Search form */}
      <form
        onSubmit={handleSearch}
        className="bg-card border border-border rounded-xl p-6 space-y-4"
      >
        <div className="space-y-1.5">
          <Label htmlFor="batch-no">Batch Number</Label>
          <div className="flex gap-2">
            <Input
              id="batch-no"
              placeholder="e.g. DM-BATCH-2026-001"
              value={batchInput}
              onChange={(e) => setBatchInput(e.target.value)}
              className="flex-1"
              data-ocid="coa_verify.batch_input"
            />
            <Button
              type="submit"
              disabled={!batchInput.trim() || isLoading}
              data-ocid="coa_verify.search_button"
            >
              <Search className="h-4 w-4 mr-1" /> Verify
            </Button>
          </div>
        </div>
      </form>

      {/* Result */}
      {searchBatch &&
        !isLoading &&
        (coa ? (
          <div
            className="bg-card border border-green-500/30 rounded-xl p-6 space-y-5"
            data-ocid="coa_verify.success_state"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-green-500/10 text-green-700 border border-green-500/30">
                  <CheckCircle2 className="h-3.5 w-3.5" /> ✓ VERIFIED AUTHENTIC
                </span>
                <p className="text-sm text-muted-foreground mt-1">
                  Batch #{coa.batchNo}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Product
                  </p>
                  <p className="font-semibold text-foreground">
                    {coa.productName}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Yarn Diameter
                  </p>
                  <p className="font-semibold text-foreground">
                    {coa.yarnDiameter}
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Tensile Strength
                  </p>
                  <p className="font-semibold text-foreground">
                    {coa.tensileStrength}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Material Composition
                  </p>
                  <p className="font-semibold text-foreground">
                    {coa.materialComposition}
                  </p>
                </div>
              </div>
            </div>

            {coa.pdfUrl && (
              <a
                href={coa.pdfUrl}
                target="_blank"
                rel="noreferrer"
                data-ocid="coa_verify.download_link"
              >
                <Button type="button" className="gap-2">
                  <Download className="h-4 w-4" /> Download COA Certificate
                </Button>
              </a>
            )}
          </div>
        ) : (
          <div
            className="bg-amber-50 border border-amber-300 rounded-xl p-6 space-y-3"
            data-ocid="coa_verify.error_state"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="font-semibold text-amber-900">
                  Batch number pending verification
                </p>
                <p className="text-sm text-amber-800">
                  If you recently purchased this product, certificate
                  verification may take 24–48 hours. For urgent queries, contact{" "}
                  <a
                    href="mailto:dhruvmonofil@gmail.com"
                    className="underline font-medium"
                  >
                    dhruvmonofil@gmail.com
                  </a>{" "}
                  or call your sales representative.
                </p>
              </div>
            </div>
          </div>
        ))}

      {/* Empty / intro state */}
      {!searchBatch && (
        <div
          className="bg-muted/30 border border-border rounded-xl p-10 text-center space-y-3"
          data-ocid="coa_verify.empty_state"
        >
          <Award className="h-10 w-10 text-primary/40 mx-auto" />
          <p className="text-sm text-muted-foreground">
            Enter a batch number above to verify material authenticity and
            download the Certificate of Authenticity.
          </p>
        </div>
      )}
    </div>
  );
}
