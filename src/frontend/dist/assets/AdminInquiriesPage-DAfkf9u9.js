import { r as reactExports, at as useBulkInquiries, au as useUpdateInquiryStatus, av as InquiryStatus, j as jsxRuntimeExports, t as MessageSquare, B as Badge, a as Button, M as Mail, C as ChevronRight, ak as Dialog, am as DialogContent, an as DialogHeader, ao as DialogTitle, s as Phone, ap as DialogFooter } from "./index-C-7wVi_8.js";
import { S as Skeleton } from "./skeleton-B4dVUQhW.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, C as CircleX } from "./tabs-9NqschbI.js";
import { C as CircleCheckBig } from "./circle-check-big-DtHcVNOH.js";
import { C as Clock } from "./clock-B37GVtgD.js";
import { f as format } from "./format-BztHtY6s.js";
import "./index-Cxe9HWNm.js";
import "./index-rWlPRj6d.js";
const STATUS_CONFIG = {
  [InquiryStatus.Pending]: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    next: InquiryStatus.Contacted,
    nextLabel: "Mark Contacted",
    icon: Clock
  },
  [InquiryStatus.Contacted]: {
    label: "Contacted",
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    next: InquiryStatus.Closed,
    nextLabel: "Mark Closed",
    icon: CircleCheckBig
  },
  [InquiryStatus.Closed]: {
    label: "Closed",
    className: "bg-muted text-muted-foreground border-border",
    icon: CircleX
  }
};
function AdminInquiriesPage() {
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [selectedInquiry, setSelectedInquiry] = reactExports.useState(null);
  const { data: inquiries, isLoading } = useBulkInquiries();
  const updateStatusMutation = useUpdateInquiryStatus();
  const filtered = (inquiries ?? []).filter((inq) => activeTab === "all" ? true : inq.status === activeTab).sort((a, b) => Number(b.createdAt - a.createdAt));
  const fmtDate = (ts) => format(new Date(Number(ts / 1000000n)), "dd MMM yyyy");
  const pendingCount = (inquiries ?? []).filter(
    (i) => i.status === InquiryStatus.Pending
  ).length;
  const TABS = [
    { value: "all", label: "All" },
    { value: InquiryStatus.Pending, label: "Pending" },
    { value: InquiryStatus.Contacted, label: "Contacted" },
    { value: InquiryStatus.Closed, label: "Closed" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "admin_inquiries.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Bulk Inquiries" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
        (inquiries ?? []).length,
        " total",
        pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-2 text-amber-600 font-medium", children: [
          "• ",
          pendingCount,
          " need attention"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tabs,
      {
        value: activeTab,
        onValueChange: (v) => setActiveTab(v),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(TabsList, { className: "bg-card border border-border h-9 gap-0.5", children: TABS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: t.value,
            className: "text-xs px-3 h-7 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
            "data-ocid": `admin_inquiries.filter_tab_${t.value}`,
            children: [
              t.label,
              t.value !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 font-mono", children: [
                "(",
                (inquiries ?? []).filter((i) => i.status === t.value).length,
                ")"
              ] })
            ]
          },
          t.value
        )) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-sm", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: Array.from({ length: 5 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, i)
    )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-muted-foreground",
        "data-ocid": "admin_inquiries.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-12 w-12 mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No inquiries found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Bulk inquiries from customers will appear here" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40", children: [
        "Company",
        "Contact",
        "Submitted",
        "Requirements",
        "Status",
        "Actions"
      ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: filtered.map((inq, i) => {
        const cfg = STATUS_CONFIG[inq.status];
        const Icon = cfg.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/30 transition-colors cursor-pointer",
            "data-ocid": `admin_inquiries.item.${i + 1}`,
            onClick: () => setSelectedInquiry(inq),
            onKeyDown: (e) => e.key === "Enter" && setSelectedInquiry(inq),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-xs", children: inq.companyName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "ID: ",
                  String(inq.id)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground", children: inq.contactName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: inq.phone })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: fmtDate(inq.createdAt) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-[200px] truncate", children: inq.requirements }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: `text-xs gap-1 ${cfg.className}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-2.5 w-2.5" }),
                    cfg.label
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: "px-4 py-3",
                  onClick: (e) => e.stopPropagation(),
                  onKeyDown: (e) => e.stopPropagation(),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    cfg.next && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        className: "h-7 text-xs",
                        disabled: updateStatusMutation.isPending,
                        onClick: () => updateStatusMutation.mutate({
                          id: inq.id,
                          status: cfg.next
                        }),
                        "data-ocid": `admin_inquiries.status_button.${i + 1}`,
                        children: cfg.nextLabel
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: `mailto:${inq.email}`,
                        onClick: (e) => e.stopPropagation(),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "sm",
                            className: "h-7 w-7 p-0 text-muted-foreground hover:text-primary",
                            "aria-label": "Email contact",
                            "data-ocid": `admin_inquiries.email_button.${i + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3.5 w-3.5" })
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "ghost",
                        size: "sm",
                        className: "h-7 text-xs gap-1 text-primary",
                        onClick: () => setSelectedInquiry(inq),
                        "data-ocid": `admin_inquiries.view_button.${i + 1}`,
                        children: [
                          "Details ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" })
                        ]
                      }
                    )
                  ] })
                }
              )
            ]
          },
          String(inq.id)
        );
      }) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!selectedInquiry,
        onOpenChange: (v) => !v && setSelectedInquiry(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          DialogContent,
          {
            className: "max-w-md",
            "data-ocid": "admin_inquiries.detail_dialog",
            children: selectedInquiry && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: selectedInquiry.companyName }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Contact" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: selectedInquiry.contactName })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Date" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: fmtDate(selectedInquiry.createdAt) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: `mailto:${selectedInquiry.email}`,
                      className: "flex-1",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          variant: "outline",
                          size: "sm",
                          className: "w-full gap-2 text-xs",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3.5 w-3.5" }),
                            selectedInquiry.email
                          ]
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${selectedInquiry.phone}`, className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "outline",
                      size: "sm",
                      className: "w-full gap-2 text-xs",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3.5 w-3.5" }),
                        selectedInquiry.phone
                      ]
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Requirements" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted/40 border border-border rounded-lg p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground whitespace-pre-wrap", children: selectedInquiry.requirements }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Current Status:" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `text-xs ${STATUS_CONFIG[selectedInquiry.status].className}`,
                      children: STATUS_CONFIG[selectedInquiry.status].label
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setSelectedInquiry(null),
                    "data-ocid": "admin_inquiries.detail_close_button",
                    children: "Close"
                  }
                ),
                STATUS_CONFIG[selectedInquiry.status].next && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    disabled: updateStatusMutation.isPending,
                    onClick: () => {
                      updateStatusMutation.mutate({
                        id: selectedInquiry.id,
                        status: STATUS_CONFIG[selectedInquiry.status].next
                      });
                      setSelectedInquiry(null);
                    },
                    className: "gap-2",
                    "data-ocid": "admin_inquiries.detail_status_button",
                    children: STATUS_CONFIG[selectedInquiry.status].nextLabel
                  }
                )
              ] })
            ] })
          }
        )
      }
    )
  ] });
}
export {
  AdminInquiriesPage as default
};
