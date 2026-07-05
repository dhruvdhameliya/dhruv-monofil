import { SampleStatus } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useSampleRequests, useSubmitSampleRequest } from "@/hooks/useQueries";
import { FlaskConical, PackagePlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const STATUS_COLORS: Record<string, string> = {
  [SampleStatus.Pending]: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  [SampleStatus.Processing]: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  [SampleStatus.Dispatched]:
    "bg-purple-500/10 text-purple-600 border-purple-500/30",
  [SampleStatus.Delivered]:
    "bg-green-500/10 text-green-600 border-green-500/30",
};

export default function SamplesPage() {
  const { data: requests, isLoading } = useSampleRequests();
  const submitMutation = useSubmitSampleRequest();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    productName: "",
    productId: "",
    targetApplication: "",
    colorCodeRef: "",
    shippingAddress: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.productId.trim() ||
      !form.targetApplication.trim() ||
      !form.shippingAddress.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    submitMutation.mutate(
      {
        productId: form.productId.trim(),
        targetApplication: form.targetApplication.trim(),
        colorCodeRef: form.colorCodeRef.trim() || undefined,
        shippingAddress: form.shippingAddress.trim(),
      },
      {
        onSuccess: () => {
          toast.success("Sample request submitted successfully.");
          setForm({
            productName: "",
            productId: "",
            targetApplication: "",
            colorCodeRef: "",
            shippingAddress: "",
          });
          setShowForm(false);
        },
        onError: (e: Error) => toast.error(e.message),
      },
    );
  };

  return (
    <div
      className="container max-w-3xl mx-auto px-4 py-10 space-y-10"
      data-ocid="samples.page"
    >
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Request a Production Sample
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Request a custom production sample spool matched to your specific
          application and color requirements.
        </p>
      </div>

      {/* Request form collapsible */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="w-full flex items-center justify-between px-6 py-4 hover:bg-muted/20 transition-colors"
          data-ocid="samples.toggle_form_button"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <FlaskConical className="h-4 w-4 text-primary" />
            Request New Sample
          </div>
          <PackagePlus className="h-4 w-4 text-muted-foreground" />
        </button>
        {showForm && (
          <form onSubmit={handleSubmit} className="space-y-4 px-6 pb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="product-name">
                  Product / Item Name{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="product-name"
                  placeholder="e.g. Premium Monofilament Yarn 0.40mm"
                  value={form.productName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, productName: e.target.value }))
                  }
                  data-ocid="samples.product_name_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="product-id">
                  Product / SKU ID <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="product-id"
                  placeholder="e.g. MONO-0.40MM-CLEAR"
                  value={form.productId}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, productId: e.target.value }))
                  }
                  data-ocid="samples.product_id_input"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="target-application">
                  Target Application <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="target-application"
                  placeholder="e.g. High-Speed Embroidery, Sequins, Cord Stitching"
                  value={form.targetApplication}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      targetApplication: e.target.value,
                    }))
                  }
                  data-ocid="samples.target_application_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="color-code">
                  Color Code Reference (Optional)
                </Label>
                <Input
                  id="color-code"
                  placeholder="e.g. Pantone 2593 C"
                  value={form.colorCodeRef}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, colorCodeRef: e.target.value }))
                  }
                  data-ocid="samples.color_code_input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="shipping-address">
                Sample Shipping Address{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="shipping-address"
                placeholder="Full delivery address for the sample spool"
                rows={3}
                value={form.shippingAddress}
                onChange={(e) =>
                  setForm((f) => ({ ...f, shippingAddress: e.target.value }))
                }
                data-ocid="samples.shipping_address_input"
              />
            </div>
            <div className="flex gap-3">
              <Button
                type="submit"
                className="gap-2"
                disabled={submitMutation.isPending}
                data-ocid="samples.submit_button"
              >
                <PackagePlus className="h-4 w-4" />
                {submitMutation.isPending
                  ? "Submitting…"
                  : "Submit Sample Request"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
                data-ocid="samples.cancel_form_button"
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>

      {/* Existing requests */}
      <div>
        <h2 className="font-display font-semibold text-foreground mb-4">
          My Sample Requests
        </h2>
        {isLoading && (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        )}
        {!isLoading && requests && requests.length === 0 && (
          <div
            className="bg-card border border-border rounded-xl p-10 text-center"
            data-ocid="samples.empty_state"
          >
            <FlaskConical className="h-8 w-8 text-muted-foreground/40 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              No sample requests yet. Submit your first request above.
            </p>
          </div>
        )}
        {!isLoading && requests && requests.length > 0 && (
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground">
                    Request ID
                  </th>
                  <th className="text-left px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground">
                    Product
                  </th>
                  <th className="text-left px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground hidden sm:table-cell">
                    Target Application
                  </th>
                  <th className="text-center px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right px-4 py-3 text-xs uppercase tracking-wide font-semibold text-muted-foreground hidden md:table-cell">
                    Submitted
                  </th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req, i) => (
                  <tr
                    key={req.requestId}
                    className="border-t border-border hover:bg-muted/20 transition-colors"
                    data-ocid={`samples.item.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {req.requestId}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground text-xs">
                        {req.productId}
                      </p>
                      {req.colorCodeRef && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Color: {req.colorCodeRef}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                      {req.targetApplication}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Badge
                        className={`border text-xs ${STATUS_COLORS[req.status] ?? ""}`}
                        variant="outline"
                      >
                        {req.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-xs text-muted-foreground hidden md:table-cell">
                      {req.createdAt
                        ? new Date(
                            Number(req.createdAt) / 1_000_000,
                          ).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
