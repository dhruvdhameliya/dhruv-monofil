import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OrderLib "../lib/orders";
import ProductLib "../lib/products";
import UserLib "../lib/users";
import OrderTypes "../types/orders";
import UserTypes "../types/users";
import Int "mo:core/Int";
import Float "mo:core/Float";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orderState : OrderLib.State,
  productState : ProductLib.State,
  userState : UserLib.State,
) {
  public query ({ caller }) func getDashboardStats() : async OrderTypes.DashboardStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    let productCount = ProductLib.getProductCount(productState);
    let userCount = UserLib.getUserCount(userState);
    let lowStock = ProductLib.getLowStockProducts(productState);
    let activeUserCount = UserLib.getActiveUsers(userState).size();
    OrderLib.getDashboardStats(orderState, productCount, userCount, activeUserCount, lowStock);
  };
  public query ({ caller }) func getEnhancedDashboardStats() : async OrderTypes.EnhancedDashboardStats {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    let productCount = ProductLib.getProductCount(productState);
    let userCount = UserLib.getUserCount(userState);
    let lowStock = ProductLib.getLowStockProducts(productState);
    let activeUserCount = UserLib.getActiveUsers(userState).size();
    let basicStats = OrderLib.getDashboardStats(orderState, productCount, userCount, activeUserCount, lowStock);

    // Compute usersByRole
    let allUsers = UserLib.getAllUsers(userState);
    var standard : Nat = 0;
    var vip : Nat = 0;
    var wholesale : Nat = 0;
    var adminCount : Nat = 0;
    for (u in allUsers.values()) {
      switch (u.role) {
        case (#Customer) { standard += 1 };
        case (#Employee(_)) { vip += 1 };
        case (#Admin) { adminCount += 1 };
      };
    };

    // Monthly revenue: last 30 days vs previous 30 days
    let now = Time.now();
    let thirtyDaysNs : Int = 30 * 24 * 60 * 60 * 1_000_000_000;
    let currentMonthStart = now - thirtyDaysNs;
    let prevMonthStart = now - (thirtyDaysNs * 2);
    let allOrders = OrderLib.getAllOrders(orderState);
    var monthlyRev : Float = 0.0;
    var prevMonthRev : Float = 0.0;
    var totalOrdersForAov : Nat = 0;
    let skuMap = Map.empty<Text, (Text, Nat)>();

    for (order in allOrders.values()) {
      let t = order.createdAt;
      if (t >= currentMonthStart) {
        monthlyRev += order.totalPrice - order.discountAmount;
        totalOrdersForAov += 1;
      } else if (t >= prevMonthStart) {
        prevMonthRev += order.totalPrice - order.discountAmount;
      };
      for (item in order.items.values()) {
        let pid = item.productId.toText();
        switch (skuMap.get(pid)) {
          case null { skuMap.add(pid, (item.productName, Int.abs(item.quantityKg.toInt()))) };
          case (?(name, qty)) { skuMap.add(pid, (name, qty + Int.abs(item.quantityKg.toInt()))) };
        };
      };
    };

    let aov : Nat = if (totalOrdersForAov == 0) { 0 } else {
      Int.abs(monthlyRev.toInt()) / totalOrdersForAov
    };
    let skuList = List.empty<OrderTypes.TopSku>();
    for ((pid, (pname, qty)) in skuMap.entries()) {
      skuList.add({ productId = pid; productName = pname; totalQuantity = qty });
    };
    {
      totalOrders = basicStats.totalOrders;
      pendingOrders = basicStats.pendingOrders;
      confirmedOrders = basicStats.confirmedOrders;
      totalRevenue = basicStats.totalRevenue;
      totalUsers = basicStats.totalUsers;
      totalProducts = basicStats.totalProducts;
      activeUserCount = basicStats.activeUserCount;
      lowStockProducts = basicStats.lowStockProducts;
      usersByRole = { standard; vip; wholesale; admin = adminCount };
      monthlyRevenue = Int.abs(monthlyRev.toInt());
      previousMonthRevenue = Int.abs(prevMonthRev.toInt());
      aov;
      topSkus = skuList.toArray();
    };
  };
};
