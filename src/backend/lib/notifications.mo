import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import NotifTypes "../types/notifications";
import CommonTypes "../types/common";
import Int "mo:core/Int";

module {
  public type State = {
    notifications : Map.Map<Principal, List.List<NotifTypes.NotificationInternal>>;
    adminNotifications : List.List<NotifTypes.NotificationInternal>;
    counters : { var nextNotifId : Nat };
  };

  public func initState() : State {
    {
      notifications = Map.empty<Principal, List.List<NotifTypes.NotificationInternal>>();
      adminNotifications = List.empty<NotifTypes.NotificationInternal>();
      counters = { var nextNotifId = 1 };
    };
  };

  func toShared(n : NotifTypes.NotificationInternal) : NotifTypes.Notification {
    { id = n.id; userId = n.userId; title = n.title; message = n.message; isRead = n.isRead; createdAt = n.createdAt; orderId = n.orderId };
  };

  // Send a notification to a specific user's inbox.
  public func sendNotification(state : State, userId : Principal, title : Text, message : Text, orderId : ?Nat) {
    let id = state.counters.nextNotifId;
    state.counters.nextNotifId += 1;
    let notif : NotifTypes.NotificationInternal = {
      id;
      userId;
      title;
      message;
      var isRead = false;
      createdAt = Time.now();
      orderId;
    };
    switch (state.notifications.get(userId)) {
      case (?list) { list.add(notif) };
      case null {
        let newList = List.empty<NotifTypes.NotificationInternal>();
        newList.add(notif);
        state.notifications.add(userId, newList);
      };
    };
  };

  // Send a notification to the admin inbox (not keyed by principal).
  public func sendAdminNotification(state : State, title : Text, message : Text, orderId : ?Nat) {
    let id = state.counters.nextNotifId;
    state.counters.nextNotifId += 1;
    let notif : NotifTypes.NotificationInternal = {
      id;
      // userId is not meaningful for admin notifications — use the management canister principal
      userId = Principal.fromText("aaaaa-aa");
      title;
      message;
      var isRead = false;
      createdAt = Time.now();
      orderId;
    };
    state.adminNotifications.add(notif);
  };

  public func getMyNotifications(state : State, caller : Principal) : [NotifTypes.Notification] {
    switch (state.notifications.get(caller)) {
      case (?list) {
        let arr = list.toArray();
        let sorted = arr.sort(func(a, b) = Int.compare(b.createdAt, a.createdAt));
        let limited = if (sorted.size() > 50) { sorted.sliceToArray(0, 50) } else { sorted };
        limited.map<NotifTypes.NotificationInternal, NotifTypes.Notification>(toShared);
      };
      case null { [] };
    };
  };

  // Returns the most recent admin notifications (up to 50), newest first.
  public func getAdminNotifications(state : State) : [NotifTypes.Notification] {
    let arr = state.adminNotifications.toArray();
    let sorted = arr.sort(func(a, b) = Int.compare(b.createdAt, a.createdAt));
    let limited = if (sorted.size() > 50) { sorted.sliceToArray(0, 50) } else { sorted };
    limited.map<NotifTypes.NotificationInternal, NotifTypes.Notification>(toShared);
  };

  // Returns the count of unread admin notifications.
  public func getUnreadAdminNotificationCount(state : State) : Nat {
    var count = 0;
    state.adminNotifications.forEach(func(n) { if (not n.isRead) { count += 1 } });
    count;
  };

  // Mark an admin notification as read.
  public func markAdminNotificationRead(state : State, id : Nat) : CommonTypes.Result<(), Text> {
    var found = false;
    state.adminNotifications.forEach(
      func(n) {
        if (n.id == id) {
          found := true;
          n.isRead := true;
        };
      }
    );
    if (not found) { #err("Admin notification not found") } else { #ok(()) };
  };

  public func markNotificationRead(state : State, caller : Principal, id : Nat) : CommonTypes.Result<(), Text> {
    switch (state.notifications.get(caller)) {
      case (?list) {
        var found = false;
        list.forEach(
          func(n) {
            if (n.id == id) {
              found := true;
              n.isRead := true;
            };
          }
        );
        if (not found) { #err("Notification not found") } else { #ok(()) };
      };
      case null { #err("No notifications found") };
    };
  };

  public func getUnreadCount(state : State, caller : Principal) : Nat {
    switch (state.notifications.get(caller)) {
      case (?list) {
        var count = 0;
        list.forEach(func(n) { if (not n.isRead) { count += 1 } });
        count;
      };
      case null { 0 };
    };
  };
};
