// Re-export all types from the backend bindings + frontend-specific types
export type {
  Product,
  ProductSpecs,
  ProductWithTiers,
  BulkPricingTier,
  Order,
  OrderItem,
  OrderStatus,
  PaymentMethod,
  UserProfile,
  UserRole,
  Address,
  AddressInput,
  ReferralCode,
  Notification,
  BulkOrderInquiry,
  DashboardStats,
  ProductInput,
  OrderInput,
  TierInput,
  ReferralCodeInput,
  BulkInquiryInput,
  Result,
  Result_1,
  Result_2,
  Result_3,
  Timestamp,
  ProductId,
  OrderId,
  CertificateOfAuthenticity,
  SampleRequest,
  SampleRequestInput,
  TaxSummary,
  TaxOrderLine,
  ChatSession,
  ChatMessage as BackendChatMessage,
  ReorderReminder,
  ReorderItem,
  COAInput,
} from "@/backend";

export {
  DiscountType,
  EmployeeRole,
  InquiryStatus,
  OrderStatus as OrderStatusEnum,
  UserRole__1,
  ChatStatus,
  SampleStatus,
} from "@/backend";

// Frontend-only chat type alias
export type ChatStatusType = "BotActive" | "AdminRequired" | "Resolved";

// Augmented product type with normalized imageUrls synthetic field
export interface NormalizedProduct {
  imageUrls?: string[];
}

// Frontend-only cart types
export interface CartItem {
  productId: string;
  productName: string;
  pricePerKg: number;
  quantityKg: number;
  imageUrl: string;
  specs: {
    diameter: string;
    color: string;
    tensileStrength: string;
    material: string;
    surfaceFinish: string;
  };
}

export type AuthTab = "signin" | "register";

export interface AdminCredentials {
  email: string;
  password: string;
}

export interface NotificationItem {
  id: bigint;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: bigint;
  orderId?: bigint;
}

// ─── Theme & Customization ───────────────────────────────────────────────────

export interface ThemeSettings {
  bgType: "solid" | "gradient" | "image";
  bgValue: string;
  overlayOpacity: number;
  headingFont: string;
  bodyFont: string;
  headingSize: number;
  bodySize: number;
  accentColor: string;
  cardStyle: "solid" | "glassmorphism";
  isDraft: boolean;
}

// ─── Chat / Live Support ─────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  customerId: string;
  customerName: string;
  message: string;
  sender: "bot" | "customer" | "admin";
  timestamp: bigint;
  status: "bot_active" | "admin_required" | "resolved";
}

export interface ChatThread {
  customerId: string;
  customerName: string;
  lastMessage: string;
  lastTimestamp: bigint;
  unreadCount: bigint;
  status: string;
}

// ─── User Management ─────────────────────────────────────────────────────────

export type FrontendUserRole = "admin" | "manager" | "standard";

export interface RoleDistribution {
  admin: bigint;
  manager: bigint;
  standard: bigint;
}
