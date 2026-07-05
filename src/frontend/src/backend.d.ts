import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Result_2 = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface ChatMessage__1 {
    id: string;
    isAI: boolean;
    text: string;
    timestamp: bigint;
    sessionId: string;
    fromCustomer: boolean;
}
export interface TaxSummary {
    orders: Array<TaxOrderLine>;
    totalTaxableAmount: bigint;
    totalCGST: bigint;
    totalSGST: bigint;
    totalTax: bigint;
    orderCount: bigint;
}
export interface ProductWithTiers {
    tiers: Array<BulkPricingTier>;
    product: Product;
}
export interface OrderInput {
    referralCode?: string;
    paymentMethod: PaymentMethod;
    shippingAddress: Address;
    items: Array<OrderItem>;
}
export interface CertificateOfAuthenticity {
    materialComposition: string;
    yarnDiameter: string;
    createdAt: Timestamp;
    productName: string;
    tensileStrength: string;
    pdfUrl: string;
    batchNo: string;
}
export interface COAInput {
    materialComposition: string;
    yarnDiameter: string;
    productName: string;
    tensileStrength: string;
    pdfUrl: string;
    batchNo: string;
}
export type Result_5 = {
    __kind__: "ok";
    ok: {
        manager: bigint;
        admin: bigint;
        standard: bigint;
    };
} | {
    __kind__: "err";
    err: string;
};
export type Result_4 = {
    __kind__: "ok";
    ok: Array<UserProfile>;
} | {
    __kind__: "err";
    err: string;
};
export interface ChatThread {
    customerName: string;
    status: string;
    lastMessage: string;
    unreadCount: bigint;
    lastTimestamp: Timestamp;
    customerId: string;
}
export interface SampleRequest {
    status: SampleStatus;
    requestId: string;
    createdAt: Timestamp;
    productId: string;
    colorCodeRef?: string;
    shippingAddress: string;
    customerId: Principal;
    targetApplication: string;
}
export interface TaxOrderLine {
    taxableAmount: bigint;
    cgst: bigint;
    date: bigint;
    sgst: bigint;
    orderId: string;
    totalTax: bigint;
}
export type Result_7 = {
    __kind__: "ok";
    ok: Array<BulkOrderInquiry>;
} | {
    __kind__: "err";
    err: string;
};
export interface ChatMessage {
    id: string;
    customerName: string;
    status: string;
    sender: string;
    message: string;
    timestamp: bigint;
    customerId: string;
}
export interface ProductInput {
    stockKg: number;
    name: string;
    pricePerKg: number;
    description: string;
    isActive: boolean;
    specs: ProductSpecs;
    imageBlobs: Array<ExternalBlob>;
}
export type Result_6 = {
    __kind__: "ok";
    ok: Array<Notification>;
} | {
    __kind__: "err";
    err: string;
};
export interface SampleRequestInput {
    productId: string;
    colorCodeRef?: string;
    shippingAddress: string;
    targetApplication: string;
}
export interface TierInput {
    minKg: number;
    pricePerKg: number;
}
export interface ThemeSettings {
    headingFont: string;
    headingSize: bigint;
    accentColor: string;
    isDraft: boolean;
    overlayOpacity: number;
    bgType: string;
    bodyFont: string;
    bodySize: bigint;
    cardStyle: string;
    bgValue: string;
}
export type Result_9 = {
    __kind__: "ok";
    ok: number;
} | {
    __kind__: "err";
    err: string;
};
export interface Order {
    id: OrderId;
    status: OrderStatus;
    referralCode?: string;
    paymentMethod: PaymentMethod;
    qrCodeData?: string;
    invoiceUrl?: string;
    totalKg: number;
    discountAmount: number;
    createdAt: Timestamp;
    trackingId?: string;
    updatedAt: Timestamp;
    shippingAddress: Address;
    customerId: Principal;
    items: Array<OrderItem>;
    totalPrice: number;
}
export interface DashboardStats {
    totalProducts: bigint;
    totalOrders: bigint;
    activeUserCount: bigint;
    pendingOrders: bigint;
    lowStockProducts: Array<{
        id: bigint;
        stockKg: number;
        name: string;
        pricePerKg: number;
    }>;
    totalUsers: bigint;
    totalRevenue: number;
    confirmedOrders: bigint;
}
export interface BulkInquiryInput {
    contactName: string;
    email: string;
    companyName: string;
    phone: string;
    requirements: string;
}
export type Result = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface Notification {
    id: bigint;
    title: string;
    userId: Principal;
    createdAt: Timestamp;
    isRead: boolean;
    orderId?: bigint;
    message: string;
}
export type Result_8 = {
    __kind__: "ok";
    ok: Array<ActiveUserEntry>;
} | {
    __kind__: "err";
    err: string;
};
export interface ReorderItem {
    productId: string;
    quantity: bigint;
}
export interface ReferralCode {
    id: bigint;
    discountValue: number;
    expiresAt?: Timestamp;
    code: string;
    createdAt: Timestamp;
    discountType: DiscountType;
    usageCount: bigint;
    isActive: boolean;
    maxUses?: bigint;
}
export interface UserProfile {
    id: Principal;
    name: string;
    createdAt: Timestamp;
    role: UserRole;
    email: string;
    addresses: Array<Address>;
    phone: string;
    lastLogin: Timestamp;
}
export interface Address {
    id: bigint;
    city: string;
    name: string;
    line1: string;
    line2: string;
    state: string;
    isDefault: boolean;
    phone: string;
    pincode: string;
}
export interface ActiveUserEntry {
    id: Principal;
    name: string;
    role: string;
    email: string;
    lastLogin: Timestamp;
    lastSeen: Timestamp;
}
export type Timestamp = bigint;
export interface ReorderReminder {
    productName: string;
    lastOrderItems: Array<ReorderItem>;
    daysUntilRunOut: bigint;
}
export type PaymentMethod = {
    __kind__: "UPI";
    UPI: string;
} | {
    __kind__: "Stripe";
    Stripe: null;
} | {
    __kind__: "BankTransfer";
    BankTransfer: null;
};
export interface OrderItem {
    pricePerKg: number;
    productId: bigint;
    productName: string;
    quantityKg: number;
}
export interface AddressInput {
    city: string;
    name: string;
    line1: string;
    line2: string;
    state: string;
    isDefault: boolean;
    phone: string;
    pincode: string;
}
export interface BulkPricingTier {
    id: bigint;
    minKg: number;
    pricePerKg: number;
    productId: ProductId;
}
export type Result_1 = {
    __kind__: "ok";
    ok: BulkOrderInquiry;
} | {
    __kind__: "err";
    err: string;
};
export interface UsersByRole {
    vip: bigint;
    admin: bigint;
    standard: bigint;
    wholesale: bigint;
}
export interface ProductSpecs {
    diameter: string;
    color: string;
    tensileStrength: string;
    surfaceFinish: string;
    material: string;
}
export interface EnhancedDashboardStats {
    aov: bigint;
    totalProducts: bigint;
    totalOrders: bigint;
    activeUserCount: bigint;
    pendingOrders: bigint;
    previousMonthRevenue: bigint;
    lowStockProducts: Array<{
        id: bigint;
        stockKg: number;
        name: string;
        pricePerKg: number;
    }>;
    totalUsers: bigint;
    totalRevenue: number;
    confirmedOrders: bigint;
    monthlyRevenue: bigint;
    usersByRole: UsersByRole;
    topSkus: Array<TopSku>;
}
export interface BulkOrderInquiry {
    id: bigint;
    status: InquiryStatus;
    contactName: string;
    createdAt: Timestamp;
    email: string;
    companyName: string;
    phone: string;
    requirements: string;
}
export interface ReferralCodeInput {
    discountValue: number;
    expiresAt?: Timestamp;
    code: string;
    discountType: DiscountType;
    maxUses?: bigint;
}
export interface ReorderProfile {
    predictedRunOutDate?: bigint;
    lastOrderItems: Array<ReorderItem>;
    avgOrderIntervalDays: bigint;
}
export type UserRole = {
    __kind__: "Customer";
    Customer: null;
} | {
    __kind__: "Employee";
    Employee: EmployeeRole;
} | {
    __kind__: "Admin";
    Admin: null;
};
export interface TopSku {
    productId: string;
    productName: string;
    totalQuantity: bigint;
}
export interface ChatSession {
    customerName?: string;
    status: ChatStatus;
    messages: Array<ChatMessage__1>;
    lastUpdated: bigint;
    customerId?: Principal;
    sessionId: string;
}
export type Result_3 = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export type ProductId = bigint;
export type OrderId = bigint;
export interface Product {
    id: ProductId;
    stockKg: number;
    name: string;
    createdAt: Timestamp;
    pricePerKg: number;
    description: string;
    isActive: boolean;
    specs: ProductSpecs;
    imageBlobs: Array<ExternalBlob>;
}
export enum ChatStatus {
    BotActive = "BotActive",
    AdminRequired = "AdminRequired",
    Resolved = "Resolved"
}
export enum DiscountType {
    Fixed = "Fixed",
    Percentage = "Percentage"
}
export enum EmployeeRole {
    ProductManager = "ProductManager",
    FullAdmin = "FullAdmin",
    OrderManager = "OrderManager",
    ViewOnly = "ViewOnly"
}
export enum InquiryStatus {
    Closed = "Closed",
    Contacted = "Contacted",
    Pending = "Pending"
}
export enum OrderStatus {
    Delivered = "Delivered",
    Confirmed = "Confirmed",
    CanceledByCustomer = "CanceledByCustomer",
    Cancelled = "Cancelled",
    Shipped = "Shipped",
    Pending = "Pending"
}
export enum SampleStatus {
    Dispatched = "Dispatched",
    Delivered = "Delivered",
    Processing = "Processing",
    Pending = "Pending"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAddress(input: AddressInput): Promise<Result_3>;
    addCOA(input: COAInput): Promise<Result_2>;
    adminReplyToChat(customerId: string, message: string): Promise<boolean>;
    applyReferralCode(code: string, orderTotal: number): Promise<Result_9>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    cancelOrder(orderId: bigint): Promise<Result>;
    confirmOrder(id: bigint): Promise<Result>;
    createOrder(input: OrderInput): Promise<Result_3>;
    createProduct(input: ProductInput): Promise<Result_3>;
    createReferralCode(input: ReferralCodeInput): Promise<Result_2>;
    deleteAddress(id: bigint): Promise<Result>;
    deleteProduct(id: bigint): Promise<Result>;
    escalateChatToAdmin(customerId: string): Promise<boolean>;
    getActiveSessionCount(): Promise<bigint>;
    getActiveUsers(): Promise<Result_8>;
    getAdminNotifications(): Promise<Result_6>;
    getAllChatSessions(): Promise<Array<ChatSession>>;
    getAllChatThreads(): Promise<Array<ChatThread>>;
    getAllOrders(): Promise<Array<Order>>;
    getAllSampleRequests(): Promise<Array<SampleRequest>>;
    getAllUsers(): Promise<Result_4>;
    getBulkInquiries(): Promise<Result_7>;
    getCOAByBatchNo(batchNo: string): Promise<CertificateOfAuthenticity | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getChatSession(sessionId: string): Promise<ChatSession | null>;
    getChatThread(customerId: string): Promise<Array<ChatMessage>>;
    getDashboardStats(): Promise<DashboardStats>;
    getEnhancedDashboardStats(): Promise<EnhancedDashboardStats>;
    getMyNotifications(): Promise<Result_6>;
    getMyOrders(): Promise<Array<Order>>;
    getMySampleRequests(): Promise<Array<SampleRequest>>;
    getOrder(id: bigint): Promise<Order | null>;
    getProduct(id: bigint): Promise<ProductWithTiers | null>;
    getProducts(): Promise<Array<ProductWithTiers>>;
    getReferralCodes(): Promise<Array<ReferralCode>>;
    getReorderReminder(): Promise<ReorderReminder | null>;
    getRoleDistribution(): Promise<Result_5>;
    getTaxSummary(from: bigint, to: bigint): Promise<TaxSummary>;
    getThemeSettings(): Promise<ThemeSettings>;
    getUnreadAdminNotificationCount(): Promise<Result_3>;
    getUnreadCount(): Promise<bigint>;
    getUserActivityLog(userId: Principal): Promise<Array<{
        timestamp: bigint;
        eventType: string;
    }>>;
    getUserProfile(): Promise<UserProfile | null>;
    getUsersByRole(role: string): Promise<Result_4>;
    isCallerAdmin(): Promise<boolean>;
    markAdminNotificationRead(id: bigint): Promise<Result>;
    markNotificationRead(id: bigint): Promise<Result>;
    markThreadResolved(customerId: string): Promise<boolean>;
    ping(): Promise<void>;
    publishTheme(): Promise<boolean>;
    recordUserLogin(): Promise<Result>;
    registerUser(name: string, email: string, phone: string): Promise<Result>;
    saveDraftTheme(settings: ThemeSettings): Promise<boolean>;
    sendAdminMessage(sessionId: string, text: string): Promise<Result>;
    sendChatMessage(customerId: string, customerName: string, message: string, sender: string): Promise<string>;
    sendCustomerMessage(sessionId: string, text: string): Promise<Result>;
    setBulkPricingTiers(productId: bigint, tiers: Array<TierInput>): Promise<Result>;
    startChatSession(): Promise<string>;
    submitBulkInquiry(input: BulkInquiryInput): Promise<Result_3>;
    submitSampleRequest(input: SampleRequestInput): Promise<Result_2>;
    updateAddress(id: bigint, input: AddressInput): Promise<Result>;
    updateChatStatus(sessionId: string, status: ChatStatus): Promise<Result>;
    updateInquiryStatus(id: bigint, status: InquiryStatus): Promise<Result_1>;
    updateOrderStatus(id: bigint, status: OrderStatus, trackingId: string | null): Promise<Result>;
    updateProduct(id: bigint, input: ProductInput): Promise<Result>;
    updateReorderProfile(targetUser: Principal, profile: ReorderProfile): Promise<void>;
    updateSampleRequestStatus(id: string, status: SampleStatus): Promise<Result>;
    updateUserProfile(name: string, phone: string): Promise<Result>;
    updateUserRole(userId: Principal, role: UserRole): Promise<Result>;
    validateReferralCode(code: string): Promise<ReferralCode | null>;
}
