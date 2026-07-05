import CommonTypes "common";

module {
  public type OrderId = Nat;

  public type OrderItem = {
    productId : Nat;
    productName : Text;
    pricePerKg : Float;
    quantityKg : Float;
  };

  public type OrderStatus = {
    #Pending;
    #Confirmed;
    #Shipped;
    #Delivered;
    #Cancelled;
    #CanceledByCustomer;
  };

  public type PaymentMethod = {
    #Stripe;
    #UPI : Text;
    #BankTransfer;
  };

  public type Order = {
    id : OrderId;
    customerId : Principal;
    items : [OrderItem];
    totalKg : Float;
    totalPrice : Float;
    status : OrderStatus;
    trackingId : ?Text;
    shippingAddress : CommonTypes.Address;
    paymentMethod : PaymentMethod;
    referralCode : ?Text;
    discountAmount : Float;
    invoiceUrl : ?Text;
    qrCodeData : ?Text;
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };

  public type OrderInput = {
    items : [OrderItem];
    shippingAddress : CommonTypes.Address;
    paymentMethod : PaymentMethod;
    referralCode : ?Text;
  };

  public type UsersByRole = {
    standard : Nat;
    vip : Nat;
    wholesale : Nat;
    admin : Nat;
  };

  public type TopSku = {
    productId : Text;
    productName : Text;
    totalQuantity : Nat;
  };

  public type EnhancedDashboardStats = {
    totalOrders : Nat;
    pendingOrders : Nat;
    confirmedOrders : Nat;
    totalRevenue : Float;
    totalUsers : Nat;
    totalProducts : Nat;
    activeUserCount : Nat;
    lowStockProducts : [{ id : Nat; name : Text; stockKg : Float; pricePerKg : Float }];
    usersByRole : UsersByRole;
    monthlyRevenue : Nat;
    previousMonthRevenue : Nat;
    aov : Nat;
    topSkus : [TopSku];
  };

  public type DashboardStats = {
    totalOrders : Nat;
    pendingOrders : Nat;
    confirmedOrders : Nat;
    totalRevenue : Float;
    totalUsers : Nat;
    totalProducts : Nat;
    activeUserCount : Nat;
    lowStockProducts : [{ id : Nat; name : Text; stockKg : Float; pricePerKg : Float }];
  };
};
