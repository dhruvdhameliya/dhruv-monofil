import {
  useAdminReply,
  useAllChatThreads,
  useChatThread,
  useMarkThreadResolved,
} from "@/hooks/useQueries";
import type { ChatMessage, ChatThread } from "@/types";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  MessageSquare,
  Search,
  Send,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

type FilterTab = "Active" | "Escalated" | "All" | "Resolved";

function formatTime(ts: bigint | number): string {
  const d = new Date(Number(ts));
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDate(ts: bigint | number): string {
  const d = new Date(Number(ts));
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function normalizeStatus(
  status: unknown,
): "bot_active" | "admin_required" | "resolved" {
  const s = String(status).toLowerCase();
  if (s.includes("admin")) return "admin_required";
  if (s.includes("resolve")) return "resolved";
  return "bot_active";
}

function normalizeThreads(raw: unknown[]): ChatThread[] {
  return (raw as Array<Record<string, unknown>>).map((t, i) => ({
    customerId: String(t.customerId || `thread-${i}`),
    customerName: String(t.customerName || "Unknown"),
    lastMessage: String(t.lastMessage || ""),
    lastTimestamp: BigInt(Number(t.lastTimestamp) || Date.now()),
    unreadCount: BigInt(Number(t.unreadCount) || 0),
    status: String(t.status || "bot_active"),
  }));
}

function normalizeMessages(raw: unknown[]): ChatMessage[] {
  return (raw as Array<Record<string, unknown>>).map((m, i) => ({
    id: String(m.id || `msg-${i}-${Date.now()}`),
    customerId: String(m.customerId || ""),
    customerName: String(m.customerName || ""),
    message: String(m.message || ""),
    sender: (m.sender as "bot" | "customer" | "admin") || "bot",
    timestamp: BigInt(Number(m.timestamp) || Date.now()),
    status: normalizeStatus(m.status),
  }));
}

export default function AdminLiveSupportPage() {
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<FilterTab>("All");
  const [replyText, setReplyText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: rawThreads } = useAllChatThreads();
  const threads = useMemo(
    () => normalizeThreads(rawThreads || []),
    [rawThreads],
  );

  const selectedThread = useMemo(
    () => threads.find((t) => t.customerId === selectedThreadId) || null,
    [threads, selectedThreadId],
  );

  const { data: rawMessages } = useChatThread(selectedThreadId || "");
  const messages = useMemo(
    () => normalizeMessages(rawMessages || []),
    [rawMessages],
  );

  const adminReplyMutation = useAdminReply();
  const resolveMutation = useMarkThreadResolved();

  // Auto-scroll
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll on messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Filter threads
  const filteredThreads = useMemo(() => {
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
        (t) =>
          t.customerName.toLowerCase().includes(q) ||
          t.lastMessage.toLowerCase().includes(q),
      );
    }
    return filtered.sort(
      (a, b) => Number(b.lastTimestamp) - Number(a.lastTimestamp),
    );
  }, [threads, filterTab, searchQuery]);

  const totalUnread = useMemo(
    () => threads.reduce((sum, t) => sum + Number(t.unreadCount), 0),
    [threads],
  );

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedThreadId) return;
    adminReplyMutation.mutate(
      { customerId: selectedThreadId, message: replyText.trim() },
      {
        onSuccess: () => setReplyText(""),
      },
    );
  };

  const handleResolve = () => {
    if (!selectedThreadId) return;
    resolveMutation.mutate(selectedThreadId);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendReply();
    }
  };

  return (
    <div
      className="h-[calc(100vh-3rem)] flex bg-background rounded-xl border border-border overflow-hidden"
      data-ocid="live_support.page"
    >
      {/* Left Sidebar */}
      <div className="w-[35%] min-w-[280px] border-r border-border flex flex-col bg-card">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-lg text-foreground">
              LIVE SUPPORT
            </h2>
            {totalUnread > 0 && (
              <span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-destructive text-destructive-foreground text-xs font-bold">
                {totalUnread}
              </span>
            )}
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-background border border-input rounded-md pl-8 pr-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              data-ocid="live_support.search_input"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-1">
            {(["All", "Active", "Escalated", "Resolved"] as FilterTab[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterTab(tab)}
                  className={`flex-1 px-2 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    filterTab === tab
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                  data-ocid={`live_support.filter_${tab.toLowerCase()}_tab`}
                >
                  {tab}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Thread List */}
        <div className="flex-1 overflow-y-auto">
          {filteredThreads.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
              <MessageSquare className="h-8 w-8 mb-2 opacity-40" />
              <p className="text-sm">No active chat threads</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredThreads.map((thread, idx) => {
                const isSelected = thread.customerId === selectedThreadId;
                const isEscalated = thread.status === "admin_required";
                const unread = Number(thread.unreadCount);

                return (
                  <button
                    key={thread.customerId}
                    type="button"
                    onClick={() => setSelectedThreadId(thread.customerId)}
                    className={`w-full text-left px-4 py-3 transition-colors hover:bg-white/5 ${
                      isSelected ? "bg-white/5" : ""
                    } ${isEscalated ? "border-l-2 border-amber-500" : "border-l-2 border-transparent"}`}
                    data-ocid={`live_support.thread.item.${idx + 1}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm text-foreground truncate">
                            {thread.customerName}
                          </span>
                          {isEscalated && (
                            <AlertCircle className="h-3.5 w-3.5 text-amber-400 flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                          {thread.lastMessage}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <span className="text-[10px] text-muted-foreground">
                          {formatDate(thread.lastTimestamp)}
                        </span>
                        {unread > 0 && (
                          <span className="inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                            {unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col bg-background min-w-0">
        {!selectedThread ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
            <MessageSquare className="h-12 w-12 mb-3 opacity-30" />
            <p className="text-sm font-medium">Select a conversation</p>
            <p className="text-xs mt-1 opacity-60">
              Choose a customer from the sidebar to view messages
            </p>
          </div>
        ) : (
          <>
            {/* Thread Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-card">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">
                    {selectedThread.customerName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium text-sm text-foreground">
                    {selectedThread.customerName}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    {selectedThread.status === "admin_required" ? (
                      <span className="flex items-center gap-1 text-[10px] text-amber-400">
                        <AlertCircle className="h-3 w-3" />
                        Escalated
                      </span>
                    ) : selectedThread.status === "resolved" ? (
                      <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                        <CheckCircle className="h-3 w-3" />
                        Resolved
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Bot Active
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleResolve}
                disabled={resolveMutation.isPending}
                className="px-3 py-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md hover:bg-emerald-500/20 transition-colors disabled:opacity-50"
                data-ocid="live_support.mark_resolved_button"
              >
                {resolveMutation.isPending ? "Marking..." : "Mark Resolved"}
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-0">
              <AnimatePresence initial={false}>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={msg.id || idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${
                      msg.sender === "customer" ? "items-end" : "items-start"
                    }`}
                    data-ocid={`live_support.message.item.${idx + 1}`}
                  >
                    {msg.sender === "admin" && (
                      <span className="text-[10px] text-emerald-400 font-semibold mb-0.5 ml-1">
                        Admin Reply
                      </span>
                    )}
                    <div
                      className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === "customer"
                          ? "bg-primary text-primary-foreground rounded-br-md"
                          : msg.sender === "admin"
                            ? "bg-emerald-500/15 text-emerald-100 border border-emerald-500/25 rounded-bl-md"
                            : "bg-muted text-foreground rounded-bl-md"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.message}</p>
                    </div>
                    <span className="text-[10px] text-muted-foreground mt-1 px-1">
                      {formatTime(msg.timestamp)}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Reply Input */}
            <div className="p-4 border-t border-border bg-card">
              <div className="flex gap-2">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your reply..."
                  rows={2}
                  className="flex-1 bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  data-ocid="live_support.reply_input"
                />
                <button
                  type="button"
                  onClick={handleSendReply}
                  disabled={!replyText.trim() || adminReplyMutation.isPending}
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center gap-2"
                  data-ocid="live_support.send_reply_button"
                  aria-label="Send reply"
                >
                  <Send className="h-4 w-4" />
                  <span className="text-sm font-medium">Send</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
