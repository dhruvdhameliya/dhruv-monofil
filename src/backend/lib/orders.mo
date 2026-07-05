import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import OrderTypes "../types/orders";
import CommonTypes "../types/common";

module {
  public type State = {
    orders : Map.Map<OrderTypes.OrderId, OrderTypes.Order>;
    counters : { var nextOrderId : Nat };
  };

  public func initState() : State {
    {
      orders = Map.empty<OrderTypes.OrderId, OrderTypes.Order>();
      counters = { var nextOrderId = 1 };
    };
  };

  func generateTrackingId(orderId : Nat) : Text {
    "DM-" # orderId.toText();
  };

  func generateQrData(order : OrderTypes.Order) : Text {
    "DHRUV-MONOFIL|ORDER:" # order.id.toText() # "|TRACKING:" # (switch (order.trackingId) { case (?t) t; case null "N/A" }) # "|CUSTOMER:" # order.customerId.toText();
  };

  public func createOrder(
    state : State,
    caller : Principal,
    input : OrderTypes.OrderInput,
    totalKg : Float,
    totalPrice : Float,
    discountAmount : Float,
  ) : CommonTypes.Result<Nat, Text> {
    if (input.items.size() == 0) { return #err("Order must have at least one item") };
    let id = state.counters.nextOrderId;
    state.counters.nextOrderId += 1;
    let now = Time.now();
    let trackingId = generateTrackingId(id);
    let order : OrderTypes.Order = {
      id;
      customerId = caller;
      items = input.items;
      totalKg;
      totalPrice;
      status = #Pending;
      trackingId = ?trackingId;
      shippingAddress = input.shippingAddress;
      paymentMethod = input.paymentMethod;
      referralCode = input.referralCode;
      discountAmount;
      invoiceUrl = null;
      qrCodeData = null;
      createdAt = now;
      updatedAt = now;
    };
    state.orders.add(id, order);
    #ok(id);
  };

  public func getMyOrders(state : State, caller : Principal) : [OrderTypes.Order] {
    let result = List.empty<OrderTypes.Order>();
    for ((_, o) in state.orders.entries()) {
      if (o.customerId == caller) { result.add(o) };
    };
    result.toArray();
  };

  public func getOrder(state : State, id : OrderTypes.OrderId) : ?OrderTypes.Order {
    state.orders.get(id);
  };

  public func getAllOrders(state : State) : [OrderTypes.Order] {
    let result = List.empty<OrderTypes.Order>();
    for ((_, o) in state.orders.entries()) {
      result.add(o);
    };
    result.toArray();
  };

  public func updateOrderStatus(state : State, id : OrderTypes.OrderId, status : OrderTypes.OrderStatus, trackingId : ?Text) : CommonTypes.Result<OrderTypes.Order, Text> {
    switch (state.orders.get(id)) {
      case (?existing) {
        let updated : OrderTypes.Order = {
          existing with
          status;
          trackingId = switch (trackingId) { case (?t) ?t; case null existing.trackingId };
          updatedAt = Time.now();
        };
        state.orders.add(id, updated);
        #ok(updated);
      };
      case null { #err("Order not found") };
    };
  };

  public func confirmOrder(state : State, id : OrderTypes.OrderId) : CommonTypes.Result<OrderTypes.Order, Text> {
    switch (state.orders.get(id)) {
      case (?existing) {
        let qrData = generateQrData(existing);
        let updated : OrderTypes.Order = {
          existing with
          status = #Confirmed;
          qrCodeData = ?qrData;
          updatedAt = Time.now();
        };
        state.orders.add(id, updated);
        #ok(updated);
      };
      case null { #err("Order not found") };
    };
  };

  public func cancelOrder(state : State, caller : Principal, orderId : OrderTypes.OrderId) : CommonTypes.Result<OrderTypes.Order, Text> {
    switch (state.orders.get(orderId)) {
      case null { #err("Order not found") };
      case (?existing) {
        if (existing.customerId != caller) {
          return #err("Unauthorized: You do not own this order");
        };
        switch (existing.status) {
          case (#Pending) {};
          case (#Confirmed) {};
          case (_) { return #err("Order cannot be cancelled in its current status") };
        };
        let updated : OrderTypes.Order = {
          existing with
          status = #CanceledByCustomer;
          updatedAt = Time.now();
        };
        state.orders.add(orderId, updated);
        #ok(updated);
      };
    };
  };

  public func getDashboardStats(
    state : State,
    productCount : Nat,
    userCount : Nat,
    activeUserCount : Nat,
    lowStock : [{ id : Nat; name : Text; stockKg : Float; pricePerKg : Float }],
  ) : OrderTypes.DashboardStats {
    var totalOrders = 0;
    var pendingOrders = 0;
    var confirmedOrders = 0;
    var totalRevenue : Float = 0.0;
    for ((_, o) in state.orders.entries()) {
      totalOrders += 1;
      totalRevenue += o.totalPrice - o.discountAmount;
      switch (o.status) {
        case (#Pending) { pendingOrders += 1 };
        case (#Confirmed) { confirmedOrders += 1 };
        case (_) {};
      };
    };
    { totalOrders; pendingOrders; confirmedOrders; totalRevenue; totalUsers = userCount; totalProducts = productCount; activeUserCount; lowStockProducts = lowStock };
  };
};
