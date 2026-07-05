import { r as reactExports, ax as useAllChatThreads, ay as useChatThread, az as useAdminReply, aA as useMarkThreadResolved, j as jsxRuntimeExports, t as MessageSquare, i as CircleAlert, A as AnimatePresence, m as motion, aB as Send } from "./index-C-7wVi_8.js";
import { S as Search } from "./search-YIqTCU1u.js";
import { C as CircleCheckBig } from "./circle-check-big-DtHcVNOH.js";
import { C as Clock } from "./clock-B37GVtgD.js";
function formatTime(ts) {
  const d = new Date(Number(ts));
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function formatDate(ts) {
  const d = new Date(Number(ts));
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}
function normalizeStatus(status) {
  const s = String(status).toLowerCase();
  if (s.includes("admin")) return "admin_required";
  if (s.includes("resolve")) return "resolved";
  return "bot_active";
}
function normalizeThreads(raw) {
  return raw.map((t, i) => ({
    customerId: String(t.customerId || `thread-${i}`),
    customerName: String(t.customerName || "Unknown"),
    lastMessage: String(t.lastMessage || ""),
    lastTimestamp: BigInt(Number(t.lastTimestamp) || Date.now()),
    unreadCount: BigInt(Number(t.unreadCount) || 0),
    status: String(t.status || "bot_active")
  }));
}
function normalizeMessages(raw) {
  return raw.map((m, i) => ({
    id: String(m.id || `msg-${i}-${Date.now()}`),
    customerId: String(m.customerId || ""),
    customerName: String(m.customerName || ""),
    message: String(m.message || ""),
    sender: m.sender || "bot",
    timestamp: BigInt(Number(m.timestamp) || Date.now()),
    status: normalizeStatus(m.status)
  }));
}
function AdminLiveSupportPage() {
  const [selectedThreadId, setSelectedThreadId] = reactExports.useState(null);
  const [filterTab, setFilterTab] = reactExports.useState("All");
  const [replyText, setReplyText] = reactExports.useState("");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const messagesEndRef = reactExports.useRef(null);
  const { data: rawThreads } = useAllChatThreads();
  const threads = reactExports.useMemo(
    () => normalizeThreads(rawThreads || []),
    [rawThreads]
  );
  const selectedThread = reactExports.useMemo(
    () => threads.find((t) => t.customerId === selectedThreadId) || null,
    [threads, selectedThreadId]
  );
  const { data: rawMessages } = useChatThread(selectedThreadId || "");
  const messages = reactExports.useMemo(
    () => normalizeMessages(rawMessages || []),
    [rawMessages]
  );
  const adminReplyMutation = useAdminReply();
  const resolveMutation = useMarkThreadResolved();
  reactExports.useEffect(() => {
    var _a;
    (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  const filteredThreads = reactExports.useMemo(() => {
    let filtered = threads;
    if (filterTab === "Active") {
      filtered = threads.filter((t) => t.status === "bot_active");
    } else if (filterTab === "Escalated") {
      filtered = threads.filter((t) => t.status === "admin_required");
    } else if (filterTab === "Resolved") {
      filtered = threads.filter((t) => t.status === "resolved");
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) => t.customerName.toLowerCase().includes(q) || t.lastMessage.toLowerCase().includes(q)
      );
    }
    return filtered.sort(
      (a, b) => Number(b.lastTimestamp) - Number(a.lastTimestamp)
    );
  }, [threads, filterTab, searchQuery]);
  const totalUnread = reactExports.useMemo(
    () => threads.reduce((sum, t) => sum + Number(t.unreadCount), 0),
    [threads]
  );
  const handleSendReply = () => {
    if (!replyText.trim() || !selectedThreadId) return;
    adminReplyMutation.mutate(
      { customerId: selectedThreadId, message: replyText.trim() },
      {
        onSuccess: () => setReplyText("")
      }
    );
  };
  const handleResolve = () => {
    if (!selectedThreadId) return;
    resolveMutation.mutate(selectedThreadId);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendReply();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "h-[calc(100vh-3rem)] flex bg-background rounded-xl border border-border overflow-hidden",
      "data-ocid": "live_support.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-[35%] min-w-[280px] border-r border-border flex flex-col bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "LIVE SUPPORT" }),
              totalUnread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-destructive text-destructive-foreground text-xs font-bold", children: totalUnread })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  placeholder: "Search customers...",
                  value: searchQuery,
                  onChange: (e) => setSearchQuery(e.target.value),
                  className: "w-full bg-background border border-input rounded-md pl-8 pr-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary",
                  "data-ocid": "live_support.search_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: ["All", "Active", "Escalated", "Resolved"].map(
              (tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFilterTab(tab),
                  className: `flex-1 px-2 py-1.5 text-xs font-medium rounded-md transition-colors ${filterTab === tab ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`,
                  "data-ocid": `live_support.filter_${tab.toLowerCase()}_tab`,
                  children: tab
                },
                tab
              )
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: filteredThreads.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-40 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-8 w-8 mb-2 opacity-40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No active chat threads" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: filteredThreads.map((thread, idx) => {
            const isSelected = thread.customerId === selectedThreadId;
            const isEscalated = thread.status === "admin_required";
            const unread = Number(thread.unreadCount);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedThreadId(thread.customerId),
                className: `w-full text-left px-4 py-3 transition-colors hover:bg-white/5 ${isSelected ? "bg-white/5" : ""} ${isEscalated ? "border-l-2 border-amber-500" : "border-l-2 border-transparent"}`,
                "data-ocid": `live_support.thread.item.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-sm text-foreground truncate", children: thread.customerName }),
                      isEscalated && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3.5 w-3.5 text-amber-400 flex-shrink-0" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: thread.lastMessage })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: formatDate(thread.lastTimestamp) }),
                    unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold", children: unread })
                  ] })
                ] })
              },
              thread.customerId
            );
          }) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex flex-col bg-background min-w-0", children: !selectedThread ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-12 w-12 mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "Select a conversation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1 opacity-60", children: "Choose a customer from the sidebar to view messages" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-3 border-b border-border bg-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary", children: selectedThread.customerName.charAt(0).toUpperCase() }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-medium text-sm text-foreground", children: selectedThread.customerName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5", children: selectedThread.status === "admin_required" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-amber-400", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-3 w-3" }),
                  "Escalated"
                ] }) : selectedThread.status === "resolved" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-emerald-400", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3 w-3" }),
                  "Resolved"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
                  "Bot Active"
                ] }) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleResolve,
                disabled: resolveMutation.isPending,
                className: "px-3 py-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md hover:bg-emerald-500/20 transition-colors disabled:opacity-50",
                "data-ocid": "live_support.mark_resolved_button",
                children: resolveMutation.isPending ? "Marking..." : "Mark Resolved"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-4 min-h-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: messages.map((msg, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                className: `flex flex-col ${msg.sender === "customer" ? "items-end" : "items-start"}`,
                "data-ocid": `live_support.message.item.${idx + 1}`,
                children: [
                  msg.sender === "admin" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-emerald-400 font-semibold mb-0.5 ml-1", children: "Admin Reply" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.sender === "customer" ? "bg-primary text-primary-foreground rounded-br-md" : msg.sender === "admin" ? "bg-emerald-500/15 text-emerald-100 border border-emerald-500/25 rounded-bl-md" : "bg-muted text-foreground rounded-bl-md"}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "whitespace-pre-wrap", children: msg.message })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground mt-1 px-1", children: formatTime(msg.timestamp) })
                ]
              },
              msg.id || idx
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-t border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                value: replyText,
                onChange: (e) => setReplyText(e.target.value),
                onKeyDown: handleKeyDown,
                placeholder: "Type your reply...",
                rows: 2,
                className: "flex-1 bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none",
                "data-ocid": "live_support.reply_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleSendReply,
                disabled: !replyText.trim() || adminReplyMutation.isPending,
                className: "px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center gap-2",
                "data-ocid": "live_support.send_reply_button",
                "aria-label": "Send reply",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Send" })
                ]
              }
            )
          ] }) })
        ] }) })
      ]
    }
  );
}
export {
  AdminLiveSupportPage as default
};
