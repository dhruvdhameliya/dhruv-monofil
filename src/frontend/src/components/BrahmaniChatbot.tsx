import {
  useChatThread,
  useEscalateChat,
  useSendChatMessage,
} from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import type { ChatMessage } from "@/types";
import { Headphones, MessageSquare, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

function formatTime(ts: bigint | number): string {
  const d = new Date(Number(ts));
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function getGuestId(): string {
  try {
    let id = localStorage.getItem("brahmani-chat-guest-id");
    if (!id) {
      id = `guest-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem("brahmani-chat-guest-id", id);
    }
    return id;
  } catch {
    return `guest-${Date.now()}`;
  }
}

function normalizeStatus(
  status: unknown,
): "bot_active" | "admin_required" | "resolved" {
  const s = String(status).toLowerCase();
  if (s.includes("admin")) return "admin_required";
  if (s.includes("resolve")) return "resolved";
  return "bot_active";
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (
    lower.includes("product") ||
    lower.includes("yarn") ||
    lower.includes("thread") ||
    lower.includes("filament") ||
    lower.includes("embroidery")
  ) {
    return "We specialize in premium monofilament yarns and industrial threads:\n• Premium Monofilament Yarn (0.15mm–0.60mm gauge)\n• Industrial Metallic Embroidery Thread\n• Polyester High-Gauge Sewing Filament\nFor full specs, visit our Products page.";
  }
  if (
    lower.includes("order") ||
    lower.includes("track") ||
    lower.includes("where") ||
    lower.includes("status")
  ) {
    return "To check your order status, please log in and visit your Customer Dashboard. Your Order ID and Tracking ID are shown there with live status.";
  }
  if (
    lower.includes("price") ||
    lower.includes("cost") ||
    lower.includes("rate") ||
    lower.includes("pricing")
  ) {
    return "Pricing depends on gauge, volume, and your account tier. Please contact our team at dhruvmonofil@gmail.com for a custom quote.";
  }
  if (
    lower.includes("contact") ||
    lower.includes("email") ||
    lower.includes("phone") ||
    lower.includes("reach")
  ) {
    return "You can reach us at:\n• Email: dhruvmonofil@gmail.com\n• GSTI: 24AOTPD7444JZL\n• Address: Diamond Park, Surat, Gujarat - 395006";
  }
  if (lower.includes("sample") || lower.includes("spool")) {
    return "We offer sample spools! Use the 'Request Production Sample' button on any product page to request one.";
  }
  if (
    lower.includes("wholesale") ||
    lower.includes("bulk") ||
    lower.includes("b2b")
  ) {
    return "We serve wholesale buyers with special pricing tiers. Register and select 'Wholesale Buyer' role during onboarding, or contact us at dhruvmonofil@gmail.com.";
  }
  if (lower.includes("return") || lower.includes("cancel")) {
    return "For order cancellations, go to your Customer Dashboard and click 'Cancel Order' if the order is still eligible. For returns, contact our support team.";
  }
  return "I don't have that specific information right now, but I can log this request for our support team to review. Would you like to connect with an admin?";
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

export function BrahmaniChatbot() {
  const { user, isAdminLoggedIn } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isEscalated, setIsEscalated] = useState(false);
  const [lastSeenTimestamp, setLastSeenTimestamp] = useState<number>(
    Date.now(),
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const customerId = useMemo(() => {
    if (user?.id) return String(user.id);
    if (user?.email) return user.email;
    return getGuestId();
  }, [user]);

  const customerName = useMemo(() => {
    if (isAdminLoggedIn) return user?.name || "Admin";
    return user?.name || user?.email || "Guest";
  }, [user, isAdminLoggedIn]);

  const sendMessageMutation = useSendChatMessage();
  const escalateMutation = useEscalateChat();
  const { data: threadMessages } = useChatThread(customerId);

  // Sync with backend when it has more messages
  useEffect(() => {
    if (threadMessages && threadMessages.length > 0) {
      const normalized = normalizeMessages(threadMessages);
      setMessages((prev) => {
        if (normalized.length >= prev.length) {
          const hasEscalation = normalized.some(
            (m) => m.status === "admin_required",
          );
          if (hasEscalation) setIsEscalated(true);
          return normalized;
        }
        return prev;
      });
    }
  }, [threadMessages]);

  // Initial greeting
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional run-once greeting effect
  useEffect(() => {
    if (messages.length > 0) return;

    let greeting =
      "Hello! Welcome to Dhruv Monofil by Brahmani Creation. How can I assist you today?";
    if (isAdminLoggedIn) {
      greeting = `Hello ${customerName}! Admin Support Assistant ready. How can I help?`;
    } else if (user?.name) {
      greeting = `Hello ${user.name}! Welcome to Dhruv Monofil. How can I help you today?`;
    }

    const greetingMsg: ChatMessage = {
      id: `greeting-${Date.now()}`,
      customerId,
      customerName,
      message: greeting,
      sender: "bot",
      timestamp: BigInt(Date.now()),
      status: "bot_active",
    };

    setMessages([greetingMsg]);

    sendMessageMutation.mutate({
      customerId,
      customerName,
      message: greeting,
      sender: "bot",
    });
  }, []);

  // Auto-scroll
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message count
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  // Unread count
  const unreadCount = useMemo(() => {
    if (isOpen) return 0;
    return messages.filter(
      (m) => m.sender === "admin" && Number(m.timestamp) > lastSeenTimestamp,
    ).length;
  }, [messages, isOpen, lastSeenTimestamp]);

  const handleOpen = () => {
    setIsOpen(true);
    setLastSeenTimestamp(Date.now());
  };

  const handleSend = useCallback(() => {
    if (!inputValue.trim()) return;
    const text = inputValue.trim();
    setInputValue("");

    const customerMsg: ChatMessage = {
      id: `cust-${Date.now()}`,
      customerId,
      customerName,
      message: text,
      sender: "customer",
      timestamp: BigInt(Date.now()),
      status: isEscalated ? "admin_required" : "bot_active",
    };

    setMessages((prev) => [...prev, customerMsg]);

    sendMessageMutation.mutate({
      customerId,
      customerName,
      message: text,
      sender: "customer",
    });

    if (!isEscalated) {
      setIsTyping(true);
      setTimeout(() => {
        const response = getBotResponse(text);
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          customerId,
          customerName,
          message: response,
          sender: "bot",
          timestamp: BigInt(Date.now()),
          status: "bot_active",
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);

        sendMessageMutation.mutate({
          customerId,
          customerName,
          message: response,
          sender: "bot",
        });
      }, 800);
    }
  }, [inputValue, customerId, customerName, isEscalated, sendMessageMutation]);

  const handleEscalate = useCallback(() => {
    setIsEscalated(true);
    const transferMsg =
      "Transferring you to a representative of Dhruv Monofil. Please hold...";

    const botMsg: ChatMessage = {
      id: `bot-esc-${Date.now()}`,
      customerId,
      customerName,
      message: transferMsg,
      sender: "bot",
      timestamp: BigInt(Date.now()),
      status: "admin_required",
    };

    setMessages((prev) => [...prev, botMsg]);

    sendMessageMutation.mutate({
      customerId,
      customerName,
      message: transferMsg,
      sender: "bot",
    });

    escalateMutation.mutate(customerId);
  }, [customerId, customerName, sendMessageMutation, escalateMutation]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
          onClick={handleOpen}
          data-ocid="chatbot.open_button"
          type="button"
          aria-label="Open chat"
        >
          <MessageSquare className="h-6 w-6" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-destructive text-destructive-foreground text-xs font-bold flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </motion.button>
      )}

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] h-[520px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            data-ocid="chatbot.window"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-display font-bold text-sm">
                  Brahmani Assistant
                </h3>
                <p className="text-[10px] opacity-80 font-mono uppercase tracking-wider">
                  DHRUV MONOFIL
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-md hover:bg-white/20 transition-colors"
                aria-label="Close chat"
                data-ocid="chatbot.close_button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background min-h-0">
              {messages.map((msg, idx) => (
                <div
                  key={msg.id || idx}
                  className={`flex flex-col ${msg.sender === "customer" ? "items-end" : "items-start"}`}
                  data-ocid={`chatbot.message.${msg.sender}`}
                >
                  {msg.sender === "admin" && (
                    <span className="text-[10px] text-emerald-400 font-semibold mb-0.5 ml-1">
                      Admin
                    </span>
                  )}
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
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
                </div>
              ))}
              {isTyping && (
                <div className="flex items-start">
                  <div className="bg-muted px-4 py-2.5 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1.5">
                      <span className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:100ms]" />
                      <span className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce [animation-delay:200ms]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Escalation button */}
            {!isEscalated && messages.length > 1 && (
              <div className="px-4 py-2.5 border-t border-border bg-card/50 shrink-0">
                <button
                  type="button"
                  onClick={handleEscalate}
                  disabled={escalateMutation.isPending}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg hover:bg-amber-500/20 transition-colors disabled:opacity-50"
                  data-ocid="chatbot.escalate_button"
                >
                  <Headphones className="h-3.5 w-3.5" />
                  {escalateMutation.isPending
                    ? "Connecting..."
                    : "Connect to Admin"}
                </button>
              </div>
            )}

            {isEscalated && (
              <div className="px-4 py-2.5 border-t border-border bg-card/50 shrink-0 text-center">
                <span className="text-xs text-amber-400 font-medium">
                  Waiting for Admin...
                </span>
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-border bg-card flex gap-2 shrink-0">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="flex-1 bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                data-ocid="chatbot.input"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!inputValue.trim() || sendMessageMutation.isPending}
                className="p-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
                data-ocid="chatbot.send_button"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
