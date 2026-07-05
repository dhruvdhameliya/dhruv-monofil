import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import ProductLib "../lib/products";
import OrderLib "../lib/orders";
import NotifLib "../lib/notifications";
import ReferralLib "../lib/referrals";
import OrderTypes "../types/orders";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orderState : OrderLib.State,
  productState : ProductLib.State,
  notifState : NotifLib.State,
  referralState : ReferralLib.State,
) {
  public shared ({ caller }) func createOrder(input : OrderTypes.OrderInput) : async CommonTypes.Result<Nat, Text> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized: Must be logged in");
    };
    // Validate stock and compute totals
    var totalKg : Float = 0.0;
    var totalPrice : Float = 0.0;
    for (item in input.items.values()) {
      switch (ProductLib.getProduct(productState, item.productId)) {
        case null { return #err("Product not found: " # debug_show(item.productId)) };
        case (?pwt) {
          if (pwt.product.stockKg < item.quantityKg) {
            return #err("Insufficient stock for: " # pwt.product.name);
          };
          if (not pwt.product.isActive) {
            return #err("Product is unavailable: " # pwt.product.name);
          };
          totalKg += item.quantityKg;
          totalPrice += item.pricePerKg * item.quantityKg;
        };
      };
    };
    // Apply referral discount
    var discountAmount : Float = 0.0;
    switch (input.referralCode) {
      case (?code) {
        switch (ReferralLib.applyReferralCode(referralState, code, totalPrice)) {
          case (#ok(discount)) { discountAmount := discount };
          case (#err(_)) {};
        };
      };
      case null {};
    };
    // Deduct stock for each item
    for (item in input.items.values()) {
      switch (ProductLib.deductStock(productState, item.productId, item.quantityKg)) {
        case (#err(e)) { return #err(e) };
        case (#ok(())) {};
      };
    };
    let result = OrderLib.createOrder(orderState, caller, input, totalKg, totalPrice, discountAmount);
    switch (result) {
      case (#ok(orderId)) {
        // Notify customer
        NotifLib.sendNotification(notifState, caller, "Order Placed Successfully", "Your order #" # debug_show(orderId) # " has been placed and is pending confirmation. Total: \u{20B9}" # debug_show(totalPrice - discountAmount), ?orderId);
        // Notify admin
        NotifLib.sendAdminNotification(notifState, "New Order Received", "Customer " # caller.toText() # " placed order #" # debug_show(orderId) # ". Total: \u{20B9}" # debug_show(totalPrice - discountAmount), ?orderId);
      };
      case (#err(_)) {};
    };
    result;
  };

  public query ({ caller }) func getMyOrders() : async [OrderTypes.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    OrderLib.getMyOrders(orderState, caller);
  };

  public query func getOrder(id : Nat) : async ?OrderTypes.Order {
    OrderLib.getOrder(orderState, id);
  };

  public query ({ caller }) func getAllOrders() : async [OrderTypes.Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    OrderLib.getAllOrders(orderState);
  };

  public shared ({ caller }) func updateOrderStatus(id : Nat, status : OrderTypes.OrderStatus, trackingId : ?Text) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    switch (OrderLib.updateOrderStatus(orderState, id, status, trackingId)) {
      case (#ok(updated)) {
        let msg = switch (status) {
          case (#Confirmed) { "Your order has been confirmed and is being processed" };
          case (#Shipped) { "Your order has been shipped. Tracking ID: " # (switch (updated.trackingId) { case (?t) t; case null "N/A" }) };
          case (#Delivered) { "Your order has been delivered. Thank you for shopping with DHRUV MONOFIL!" };
          case (#Cancelled) { "Your order has been cancelled." };
          case (#CanceledByCustomer) { "Your order has been cancelled." };
          case (#Pending) { "Your order status has been updated." };
        };
        NotifLib.sendNotification(notifState, updated.customerId, "Order Update", msg, ?id);
        #ok(());
      };
      case (#err(e)) { #err(e) };
    };
  };

  public shared ({ caller }) func cancelOrder(orderId : Nat) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized: Must be logged in");
    };
    switch (OrderLib.cancelOrder(orderState, caller, orderId)) {
      case (#ok(_)) {
        // Notify customer
        NotifLib.sendNotification(notifState, caller, "Order Cancelled", "Your order #" # debug_show(orderId) # " has been cancelled.", ?orderId);
        // Notify admin
        NotifLib.sendAdminNotification(notifState, "Order Cancelled by Customer", "Customer " # caller.toText() # " cancelled order #" # debug_show(orderId) # ".", ?orderId);
        #ok(());
      };
      case (#err(e)) { #err(e) };
    };
  };

  public shared ({ caller }) func confirmOrder(id : Nat) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    switch (OrderLib.confirmOrder(orderState, id)) {
      case (#ok(updated)) {
        NotifLib.sendNotification(notifState, updated.customerId, "Order Confirmed", "Your order has been confirmed and is being processed. QR code generated for tracking.", ?id);
        #ok(());
      };
      case (#err(e)) { #err(e) };
    };
  };
};
