import AccessControl "mo:caffeineai-authorization/access-control";
import OrderLib "../lib/orders";
import TaxLib "../lib/tax";
import TaxTypes "../types/tax";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import OrderTypes "../types/orders";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orderState : OrderLib.State,
) {
  /// Customer/admin: summarise GST line items between two UNIX timestamps (seconds).
  public shared query ({ caller }) func getTaxSummary(
    from : Nat,
    to : Nat,
  ) : async TaxTypes.TaxSummary {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be authenticated");
    };
    let allOrders = OrderLib.getAllOrders(orderState);
    let orderList = List.fromArray<OrderTypes.Order>(allOrders);
    TaxLib.getTaxSummary(orderList, from, to);
  };
};
