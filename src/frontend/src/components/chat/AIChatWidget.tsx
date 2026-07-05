import { createActor } from "@/backend";
import { useMyOrders } from "@/hooks/useQueries";
import { useAuthStore } from "@/store/authStore";
import { ChatStatus } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, MessageCircle, Send, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface LocalMessage {
  id: string;
  text: string;
  fromCustomer: boolean;
  isAI: boolean;
  timestamp: Date;
}

function formatTime(d: Date) {
  return d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function getAIResponse(
  msg: string,
  userName: string | null,
  orders: ReturnType<typeof useMyOrders>["data"],
): string | null {
  const m = msg.toLowerCase();

  if (
    m.includes("order") ||
    m.includes("tracking") ||
    m.includes("where is my")
  ) {
    if (!userName) {
      return "To check your order status, please sign in to your account first.";
    }
    if (orders && orders.length > 0) {
      const latest = orders[0];
      const trackingId = latest.trackingId ?? "Not yet assigned";
      const statusStr = String(latest.status);
      return `Your most recent order #ORD-${latest.id} is currently ${statusStr}. Tracking ID: ${trackingId}.`;
    }
    return "I don't see any orders on your account yet. Once you place an order, I can track it for you here.";
  }

  if (
    m.includes("recommend") ||
    m.includes("suggest") ||
    m.includes("industrial") ||
    m.includes("tensile") ||
    m.includes("stitching")
  ) {
    return "For high-tensile industrial stitching, we recommend our Premium Monofilament Yarn — High Tensile (0.40mm). It delivers exceptional strength and minimal elongation under load. Visit our Products page to order.";
  }

  if (
    m.includes("monofilament") ||
    m.includes("nylon") ||
    m.includes("polyester") ||
    m.includes("thread") ||
    m.includes("yarn") ||
    m.includes("filament")
  ) {
    return "DHRUV MONOFIL specialises in premium monofilament yarns, metallic embroidery threads, and high-gauge polyester sewing filaments. Our range covers diameters from 0.15mm to 0.60mm — engineered for embroidery, industrial stitching, filtration, and technical textiles.";
  }

  if (
    m.includes("price") ||
    m.includes("cost") ||
    m.includes("rate") ||
    m.includes("wholesale") ||
    m.includes("bulk")
  ) {
    return "Please visit our Products page for current retail pricing. For wholesale or bulk rates, contact us at dhruvmonofil@gmail.com — our team will provide a custom quote within 24 hours.";
  }

  if (
    m.includes("contact") ||
    m.includes("email") ||
    m.includes("phone") ||
    m.includes("reach")
  ) {
    return "You can reach us at dhruvmonofil@gmail.com. GSTI: 24AOTPD7444JZL. Our team is available Mon–Sat, 9 am–6 pm IST.";
  }

  if (
    m.includes("connect to admin") ||
    m.includes("human") ||
    m.includes("person") ||
    m.includes("representative") ||
    m.includes("agent")
  ) {
    return null; // Trigger admin escalation path
  }

  return 'Thank you for your message. Our team will get back to you shortly. Or type "Connect to Admin" to speak with a representative now.';
}

export function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [sending, setSending] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);

  const { user } = useAuthStore();
  const { actor } = useActor(createActor);
  const { data: orders } = useMyOrders();
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Poll backend session when in admin mode
  const { data: chatSession } = useQuery({
    queryKey: ["chat-session", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return null;
      return actor.getChatSession(sessionId);
    },
    enabled: !!actor && !!sessionId && isAdminMode,
    refetchInterval: 5_000,
  });

  // Sync admin messages from backend into local state
  useEffect(() => {
    if (!chatSession || !isAdminMode) return;
    const adminMsgs = chatSession.messages.filter(
      (m) => !m.fromCustomer && !m.isAI,
    );
    setMessages((prev) => {
      const existingIds = new Set(prev.map((m) => m.id));
      const newOnes = adminMsgs
        .filter((m) => !existingIds.has(m.id))
        .map((m) => ({
          id: m.id,
          text: m.text,
          fromCustomer: false,
          isAI: false,
          timestamp: new Date(Number(m.timestamp) / 1_000_000),
        }));
      return newOnes.length > 0 ? [...prev, ...newOnes] : prev;
    });
  }, [chatSession, isAdminMode]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Auto-focus input
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  const addMessage = useCallback(
    (text: string, fromCustomer: boolean, isAI = true) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `local-${Date.now()}-${Math.random()}`,
          text,
          fromCustomer,
          isAI,
          timestamp: new Date(),
        },
      ]);
    },
    [],
  );

  const handleOpen = async () => {
    setOpen(true);
    if (sessionStarted) return;
    setSessionStarted(true);

    // Greeting
    const greeting = user?.name
      ? `Hello ${user.name}, I'm your Dhruv Monofil assistant. How can I help you today?`
      : "Welcome to Dhruv Monofil! How can I help you today?";
    addMessage(greeting, false, true);

    // Start backend session
    if (actor) {
      try {
        const sid = await actor.startChatSession();
        setSessionId(sid);
      } catch {
        // Session creation failed silently — chat still works client-side
      }
    }
  };

  const handleConnectAdmin = async () => {
    addMessage(
      "Transferring you to a representative of Dhruv Monofil. Please hold...",
      false,
      true,
    );
    setIsAdminMode(true);
    if (actor && sessionId) {
      try {
        await actor.updateChatStatus(sessionId, ChatStatus.AdminRequired);
      } catch {
        // best-effort
      }
    }
  };

  const handleSend = async () => {
    const text = inputVal.trim();
    if (!text || sending) return;

    setInputVal("");
    setSending(true);
    addMessage(text, true, false);

    try {
      // Check for admin escalation
      const isEscalation =
        text.toLowerCase().includes("connect to admin") ||
        text.toLowerCase().includes("human") ||
        (text.toLowerCase().includes("person") && text.length < 40) ||
        text.toLowerCase().includes("representative") ||
        text.toLowerCase().includes("agent");

      if (isEscalation && !isAdminMode) {
        await handleConnectAdmin();
        setSending(false);
        return;
      }

      if (!isAdminMode) {
        // Client-side AI response
        const aiReply = getAIResponse(text, user?.name ?? null, orders);
        if (aiReply === null) {
          await handleConnectAdmin();
        } else {
          setTimeout(() => addMessage(aiReply, false, true), 400);
        }
      }

      // Store in backend
      if (actor && sessionId) {
        await actor.sendCustomerMessage(sessionId, text);
      }
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating bubble */}
      <button
        type="button"
        aria-label={open ? "Close chat" : "Open support chat"}
        data-ocid="chat.bubble_button"
        onClick={open ? () => setOpen(false) : handleOpen}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg bg-foreground text-background transition-all duration-200 hover:scale-105 active:scale-95 ${
          !open ? "animate-pulse-soft" : ""
        }`}
        style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.22)" }}
      >
        {open ? (
          <ChevronDown className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col bg-white rounded-2xl overflow-hidden"
          style={{
            width: 360,
            height: 480,
            boxShadow:
              "0 8px 40px rgba(0,0,0,0.16), 0 0 0 1px rgba(0,0,0,0.06)",
          }}
          data-ocid="chat.panel"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 leading-tight">
                  Dhruv Monofil Support
                </p>
                {isAdminMode ? (
                  <span className="text-[10px] font-medium text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full">
                    Connected to Admin Support
                  </span>
                ) : (
                  <p className="text-[11px] text-green-600 font-medium">
                    ● Online
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              data-ocid="chat.close_button"
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gray-50">
            {messages.length === 0 && (
              <div className="text-center text-xs text-gray-400 pt-8">
                Start a conversation below
              </div>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.fromCustomer ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-3 py-2 text-sm leading-relaxed ${
                    msg.fromCustomer
                      ? "bg-gray-100 text-gray-900 rounded-2xl rounded-br-none"
                      : "bg-white text-gray-900 border border-gray-200 rounded-2xl rounded-bl-none"
                  }`}
                  style={{ wordBreak: "break-word" }}
                >
                  {msg.text}
                  <p className="text-[10px] text-gray-400 mt-1 text-right">
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {/* Connect to Admin CTA — show after any AI message when not already in admin mode */}
            {!isAdminMode &&
              messages.length > 0 &&
              messages[messages.length - 1]?.isAI && (
                <div className="flex justify-start">
                  <button
                    type="button"
                    data-ocid="chat.connect_admin_button"
                    onClick={handleConnectAdmin}
                    className="text-[11px] font-medium text-gray-600 border border-gray-200 rounded-full px-3 py-1 bg-white hover:bg-gray-100 transition-colors"
                  >
                    Connect to Admin →
                  </button>
                </div>
              )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-3 py-3 border-t border-gray-100 bg-white flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              placeholder="Type a message..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              data-ocid="chat.message_input"
              className="flex-1 text-sm bg-gray-50 border border-gray-200 rounded-full px-4 py-2 outline-none focus:border-gray-400 transition-colors placeholder:text-gray-400"
              disabled={sending}
            />
            <button
              type="button"
              aria-label="Send message"
              data-ocid="chat.send_button"
              onClick={handleSend}
              disabled={!inputVal.trim() || sending}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-900 text-white disabled:opacity-40 hover:bg-gray-700 transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
