import { type ThemeSettings, createActor } from "@/backend";
import type {
  CertificateOfAuthenticity,
  ChatSession,
  ReorderReminder,
  SampleRequestInput,
  TaxSummary,
} from "@/backend";
import { normalizeProductWithTiers } from "@/hooks/useProducts";
import type {
  AddressInput,
  Notification as BackendNotification,
  BulkInquiryInput,
  CartItem,
  OrderInput,
} from "@/types";
import type { InquiryStatus } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ─── Products ────────────────────────────────────────────────────────────────

export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.getProducts();
      return raw.map(normalizeProductWithTiers);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const raw = await actor.getProduct(id);
      if (!raw) return null;
      return normalizeProductWithTiers(raw);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

// ─── Orders ──────────────────────────────────────────────────────────────────

export function useMyOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["my-orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useOrder(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["order", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getOrder(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: OrderInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.createOrder(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-orders"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Order creation failed");
    },
  });
}

// ─── User / Address ───────────────────────────────────────────────────────────

export function useUserProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, phone }: { name: string; phone: string }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.updateUserProfile(name, phone);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Profile updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Profile update failed");
    },
  });
}

export function useAddAddress() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddressInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.addAddress(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Address saved");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to save address");
    },
  });
}

export function useUpdateAddress() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: bigint; input: AddressInput }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.updateAddress(id, input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Address updated");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update address");
    },
  });
}

export function useDeleteAddress() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.deleteAddress(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      toast.success("Address removed");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to remove address");
    },
  });
}

// ─── Notifications ────────────────────────────────────────────────────────────

export function useMyNotifications() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["my-notifications"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMyNotifications();
      if (result.__kind__ === "err") return [];
      return result.ok;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useUnreadCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["unread-count"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getUnreadCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useMarkNotificationRead() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.markNotificationRead(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unread-count"] });
    },
  });
}

// ─── Referral Code ────────────────────────────────────────────────────────────

export function useValidateReferralCode() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.validateReferralCode(code);
    },
  });
}

export function useApplyReferralCode() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      code,
      orderId,
    }: { code: string; orderId: bigint }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.applyReferralCode(code, Number(orderId));
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-orders"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Invalid referral code");
    },
  });
}

// ─── Bulk Inquiry ────────────────────────────────────────────────────────────

export function useSubmitBulkInquiry() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (input: BulkInquiryInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.submitBulkInquiry(input);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Submission failed. Please try again.");
    },
  });
}

// ─── Cart Validation ──────────────────────────────────────────────────────────

export function useCartValidation(items: CartItem[]) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [
      "cart-validation",
      items.map((i) => `${i.productId}:${i.quantityKg}`).join(","),
    ],
    queryFn: async () => {
      if (!actor || items.length === 0) return { valid: true, issues: [] };
      const products = await actor.getProducts();
      const issues: string[] = [];
      for (const item of items) {
        const found = products.find(
          (p) => p.product.id.toString() === item.productId,
        );
        if (!found) {
          issues.push(`${item.productName} is no longer available`);
        } else if (found.product.stockKg < item.quantityKg) {
          issues.push(
            `${item.productName}: only ${found.product.stockKg}kg available (you have ${item.quantityKg}kg in cart)`,
          );
        }
      }
      return { valid: issues.length === 0, issues };
    },
    enabled: !!actor && !isFetching && items.length > 0,
  });
}

// ─── Admin ───────────────────────────────────────────────────────────────────

export function useAllOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["all-orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useAllUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["all-users"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getAllUsers();
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useActiveUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["active-users"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getActiveUsers();
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useDashboardStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useReferralCodes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["referral-codes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReferralCodes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBulkInquiries() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["bulk-inquiries"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getBulkInquiries();
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useUpdateInquiryStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: bigint; status: InquiryStatus }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.updateInquiryStatus(id, status);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: (_, { status }) => {
      toast.success(`Inquiry marked as ${status}`);
      queryClient.invalidateQueries({ queryKey: ["bulk-inquiries"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "inquiries"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to update status"),
  });
}

export function useCancelOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (orderId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.cancelOrder(orderId);
      if (result.__kind__ === "err") throw new Error(String(result.err));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-orders"] });
      toast.success("Order cancelled successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to cancel order");
    },
  });
}

export function useAdminNotifications() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BackendNotification[]>({
    queryKey: ["admin-notifications"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        const extended = actor as unknown as {
          getAdminNotifications(): Promise<
            | { __kind__: "ok"; ok: BackendNotification[] }
            | { __kind__: "err"; err: string }
          >;
        };
        const result = await extended.getAdminNotifications();
        if (result.__kind__ === "err") return [];
        return result.ok;
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10_000,
  });
}

export function useAdminUnreadCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["admin-unread-count"],
    queryFn: async () => {
      if (!actor) return 0n;
      try {
        const extended = actor as unknown as {
          getUnreadAdminNotificationCount(): Promise<
            { __kind__: "ok"; ok: bigint } | { __kind__: "err"; err: string }
          >;
        };
        const result = await extended.getUnreadAdminNotificationCount();
        return result.__kind__ === "ok" ? result.ok : 0n;
      } catch {
        return 0n;
      }
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10_000,
  });
}

// ─── Certificate of Authenticity ──────────────────────────────────────────────

export function useCOAByBatchNo(batchNo: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<CertificateOfAuthenticity | null>({
    queryKey: ["coa", batchNo],
    queryFn: async () => {
      if (!actor || !batchNo.trim()) return null;
      return actor.getCOAByBatchNo(batchNo.trim());
    },
    enabled: !!actor && !isFetching && batchNo.trim().length > 0,
  });
}

// ─── Reorder Reminder ─────────────────────────────────────────────────────────

export function useReorderReminder() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ReorderReminder | null>({
    queryKey: ["reorder-reminder"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getReorderReminder();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60_000,
  });
}

// ─── Tax Summary ──────────────────────────────────────────────────────────────

export function useTaxSummary(from: number, to: number) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TaxSummary>({
    queryKey: ["tax-summary", from, to],
    queryFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.getTaxSummary(BigInt(from), BigInt(to));
    },
    enabled: !!actor && !isFetching && from > 0 && to > 0,
  });
}

// ─── Sample Requests ──────────────────────────────────────────────────────────

export function useSampleRequests() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["my-sample-requests"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySampleRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllSampleRequestsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["admin-sample-requests"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSampleRequests();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useSubmitSampleRequest() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: SampleRequestInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.submitSampleRequest(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-sample-requests"] });
      toast.success("Sample request submitted successfully!");
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to submit sample request");
    },
  });
}

// ─── Chat Sessions ────────────────────────────────────────────────────────────

export function useChatSession(sessionId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ChatSession | null>({
    queryKey: ["chat-session", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return null;
      return actor.getChatSession(sessionId);
    },
    enabled: !!actor && !isFetching && sessionId.length > 0,
    refetchInterval: 5_000,
  });
}

export function useAllChatSessions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ChatSession[]>({
    queryKey: ["admin-chat-sessions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllChatSessions();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 10_000,
  });
}

// ─── Theme Settings ───────────────────────────────────────────────────────────

export function useThemeSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["theme-settings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getThemeSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDraftTheme() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["theme-draft"],
    queryFn: async () => {
      if (!actor) return null;
      const extended = actor as unknown as {
        getDraftThemeSettings?(): Promise<Record<string, unknown> | null>;
      };
      return extended.getDraftThemeSettings?.() ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveDraftTheme() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (settings: unknown) => {
      if (!actor) throw new Error("Not connected");
      const s = settings as Record<string, unknown>;
      const backendSettings = {
        ...s,
        headingSize: BigInt(Number(s.headingSize)),
        bodySize: BigInt(Number(s.bodySize)),
      };
      return actor.saveDraftTheme(backendSettings as ThemeSettings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["theme-draft"] });
      toast.success("Draft theme saved");
    },
    onError: (e: Error) => toast.error(e.message || "Failed to save draft"),
  });
}

export function usePublishTheme() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.publishTheme();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["theme-settings"] });
      queryClient.invalidateQueries({ queryKey: ["theme-draft"] });
      toast.success("Theme published successfully");
    },
    onError: (e: Error) => toast.error(e.message || "Failed to publish theme"),
  });
}

// ─── Live Chat (Thread-based) ─────────────────────────────────────────────────

export function useChatThread(customerId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["chat-thread", customerId],
    queryFn: async () => {
      if (!actor || !customerId) return [];
      return actor.getChatThread(customerId);
    },
    enabled: !!actor && !isFetching && customerId.length > 0,
    refetchInterval: 5_000,
  });
}

export function useAllChatThreads() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["chat-threads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllChatThreads();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5_000,
  });
}

export function useSendChatMessage() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      customerId: string;
      customerName: string;
      message: string;
      sender: "bot" | "customer" | "admin";
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.sendChatMessage(
        payload.customerId,
        payload.customerName,
        payload.message,
        payload.sender,
      );
    },
    onSuccess: (_, { customerId }) => {
      queryClient.invalidateQueries({ queryKey: ["chat-thread", customerId] });
      queryClient.invalidateQueries({ queryKey: ["chat-threads"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to send message"),
  });
}

export function useAdminReply() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      customerId,
      message,
    }: { customerId: string; message: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminReplyToChat(customerId, message);
    },
    onSuccess: (_, { customerId }) => {
      queryClient.invalidateQueries({ queryKey: ["chat-thread", customerId] });
      queryClient.invalidateQueries({ queryKey: ["chat-threads"] });
    },
    onError: (e: Error) => toast.error(e.message || "Failed to reply"),
  });
}

export function useEscalateChat() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (customerId: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.escalateChatToAdmin(customerId);
    },
    onSuccess: (_, customerId) => {
      queryClient.invalidateQueries({ queryKey: ["chat-thread", customerId] });
      queryClient.invalidateQueries({ queryKey: ["chat-threads"] });
      toast.success("Chat escalated to admin");
    },
    onError: (e: Error) => toast.error(e.message || "Escalation failed"),
  });
}

export function useMarkThreadResolved() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (customerId: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.markThreadResolved(customerId);
    },
    onSuccess: (_, customerId) => {
      queryClient.invalidateQueries({ queryKey: ["chat-thread", customerId] });
      queryClient.invalidateQueries({ queryKey: ["chat-threads"] });
      toast.success("Thread marked resolved");
    },
    onError: (e: Error) => toast.error(e.message || "Failed to resolve thread"),
  });
}

// ─── User Management ────────────────────────────────────────────────────────

export function useUpdateUserRole() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      newRole,
    }: { userId: string; newRole: string }) => {
      if (!actor) throw new Error("Not connected");
      const extended = actor as unknown as {
        updateUserRole(
          uid: string,
          role: string,
        ): Promise<
          { __kind__: "ok"; ok: unknown } | { __kind__: "err"; err: string }
        >;
      };
      const result = await extended.updateUserRole(userId, newRole);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-users"] });
      queryClient.invalidateQueries({ queryKey: ["users-by-role"] });
      queryClient.invalidateQueries({ queryKey: ["role-distribution"] });
      toast.success("User role updated");
    },
    onError: (e: Error) => toast.error(e.message || "Failed to update role"),
  });
}

export function useUsersByRole(role: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["users-by-role", role],
    queryFn: async () => {
      if (!actor || !role) return [];
      const result = await actor.getUsersByRole(role);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching && role.length > 0,
    refetchInterval: 30_000,
  });
}

export function useActiveSessionCount() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["active-session-count"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getActiveSessionCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useRoleDistribution() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["role-distribution"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getRoleDistribution();
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}
