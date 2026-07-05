import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBulkInquiries, useUpdateInquiryStatus } from "@/hooks/useQueries";
import type { BulkOrderInquiry } from "@/types";
import { InquiryStatus } from "@/types";
import { format } from "date-fns";
import {
  CheckCircle,
  ChevronRight,
  Clock,
  Mail,
  MessageSquare,
  Phone,
  XCircle,
} from "lucide-react";
import { useState } from "react";

const STATUS_CONFIG: Record<
  InquiryStatus,
  {
    label: string;
    className: string;
    next?: InquiryStatus;
    nextLabel?: string;
    icon: React.ElementType;
  }
> = {
  [InquiryStatus.Pending]: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    next: InquiryStatus.Contacted,
    nextLabel: "Mark Contacted",
    icon: Clock,
  },
  [InquiryStatus.Contacted]: {
    label: "Contacted",
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    next: InquiryStatus.Closed,
    nextLabel: "Mark Closed",
    icon: CheckCircle,
  },
  [InquiryStatus.Closed]: {
    label: "Closed",
    className: "bg-muted text-muted-foreground border-border",
    icon: XCircle,
  },
};

export default function AdminInquiriesPage() {
  const [activeTab, setActiveTab] = useState<"all" | InquiryStatus>("all");
  const [selectedInquiry, setSelectedInquiry] =
    useState<BulkOrderInquiry | null>(null);

  const { data: inquiries, isLoading } = useBulkInquiries();
  const updateStatusMutation = useUpdateInquiryStatus();

  const filtered = (inquiries ?? [])
    .filter((inq) => (activeTab === "all" ? true : inq.status === activeTab))
    .sort((a, b) => Number(b.createdAt - a.createdAt));

  const fmtDate = (ts: bigint) =>
    format(new Date(Number(ts / 1_000_000n)), "dd MMM yyyy");

  const pendingCount = (inquiries ?? []).filter(
    (i) => i.status === InquiryStatus.Pending,
  ).length;

  const TABS = [
    { value: "all", label: "All" },
    { value: InquiryStatus.Pending, label: "Pending" },
    { value: InquiryStatus.Contacted, label: "Contacted" },
    { value: InquiryStatus.Closed, label: "Closed" },
  ];

  return (
    <div className="space-y-6" data-ocid="admin_inquiries.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Bulk Inquiries
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {(inquiries ?? []).length} total
            {pendingCount > 0 && (
              <span className="ml-2 text-amber-600 font-medium">
                • {pendingCount} need attention
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as "all" | InquiryStatus)}
      >
        <TabsList className="bg-card border border-border h-9 gap-0.5">
          {TABS.map((t) => (
            <TabsTrigger
              key={t.value}
              value={t.value}
              className="text-xs px-3 h-7 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-ocid={`admin_inquiries.filter_tab_${t.value}`}
            >
              {t.label}
              {t.value !== "all" && (
                <span className="ml-1.5 font-mono">
                  (
                  {(inquiries ?? []).filter((i) => i.status === t.value).length}
                  )
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-muted-foreground"
            data-ocid="admin_inquiries.empty_state"
          >
            <MessageSquare className="h-12 w-12 mb-3 opacity-30" />
            <p className="font-medium">No inquiries found</p>
            <p className="text-sm mt-1">
              Bulk inquiries from customers will appear here
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {[
                    "Company",
                    "Contact",
                    "Submitted",
                    "Requirements",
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
                {filtered.map((inq, i) => {
                  const cfg = STATUS_CONFIG[inq.status];
                  const Icon = cfg.icon;
                  return (
                    <tr
                      key={String(inq.id)}
                      className="hover:bg-muted/30 transition-colors cursor-pointer"
                      data-ocid={`admin_inquiries.item.${i + 1}`}
                      onClick={() => setSelectedInquiry(inq)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && setSelectedInquiry(inq)
                      }
                    >
                      <td className="px-4 py-3">
                        <p className="font-semibold text-foreground text-xs">
                          {inq.companyName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ID: {String(inq.id)}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs font-medium text-foreground">
                          {inq.contactName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {inq.phone}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs text-muted-foreground">
                          {fmtDate(inq.createdAt)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-xs text-muted-foreground max-w-[200px] truncate">
                          {inq.requirements}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="outline"
                          className={`text-xs gap-1 ${cfg.className}`}
                        >
                          <Icon className="h-2.5 w-2.5" />
                          {cfg.label}
                        </Badge>
                      </td>
                      <td
                        className="px-4 py-3"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center gap-1">
                          {cfg.next && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs"
                              disabled={updateStatusMutation.isPending}
                              onClick={() =>
                                updateStatusMutation.mutate({
                                  id: inq.id,
                                  status: cfg.next!,
                                })
                              }
                              data-ocid={`admin_inquiries.status_button.${i + 1}`}
                            >
                              {cfg.nextLabel}
                            </Button>
                          )}
                          <a
                            href={`mailto:${inq.email}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-7 w-7 p-0 text-muted-foreground hover:text-primary"
                              aria-label="Email contact"
                              data-ocid={`admin_inquiries.email_button.${i + 1}`}
                            >
                              <Mail className="h-3.5 w-3.5" />
                            </Button>
                          </a>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs gap-1 text-primary"
                            onClick={() => setSelectedInquiry(inq)}
                            data-ocid={`admin_inquiries.view_button.${i + 1}`}
                          >
                            Details <ChevronRight className="h-3 w-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail modal */}
      <Dialog
        open={!!selectedInquiry}
        onOpenChange={(v) => !v && setSelectedInquiry(null)}
      >
        <DialogContent
          className="max-w-md"
          data-ocid="admin_inquiries.detail_dialog"
        >
          {selectedInquiry && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display">
                  {selectedInquiry.companyName}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Contact
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {selectedInquiry.contactName}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Date
                    </p>
                    <p className="text-sm text-foreground">
                      {fmtDate(selectedInquiry.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <a
                    href={`mailto:${selectedInquiry.email}`}
                    className="flex-1"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2 text-xs"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {selectedInquiry.email}
                    </Button>
                  </a>
                  <a href={`tel:${selectedInquiry.phone}`} className="flex-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full gap-2 text-xs"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {selectedInquiry.phone}
                    </Button>
                  </a>
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Requirements
                  </p>
                  <div className="bg-muted/40 border border-border rounded-lg p-3">
                    <p className="text-sm text-foreground whitespace-pre-wrap">
                      {selectedInquiry.requirements}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Current Status:
                  </p>
                  <Badge
                    variant="outline"
                    className={`text-xs ${STATUS_CONFIG[selectedInquiry.status].className}`}
                  >
                    {STATUS_CONFIG[selectedInquiry.status].label}
                  </Badge>
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelectedInquiry(null)}
                  data-ocid="admin_inquiries.detail_close_button"
                >
                  Close
                </Button>
                {STATUS_CONFIG[selectedInquiry.status].next && (
                  <Button
                    disabled={updateStatusMutation.isPending}
                    onClick={() => {
                      updateStatusMutation.mutate({
                        id: selectedInquiry.id,
                        status: STATUS_CONFIG[selectedInquiry.status].next!,
                      });
                      setSelectedInquiry(null);
                    }}
                    className="gap-2"
                    data-ocid="admin_inquiries.detail_status_button"
                  >
                    {STATUS_CONFIG[selectedInquiry.status].nextLabel}
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
