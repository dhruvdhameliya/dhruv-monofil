import AccessControl "mo:caffeineai-authorization/access-control";
import NotifLib "../lib/notifications";
import NotifTypes "../types/notifications";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  notifState : NotifLib.State,
) {
  public query ({ caller }) func getMyNotifications() : async CommonTypes.Result<[NotifTypes.Notification], Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    #ok(NotifLib.getMyNotifications(notifState, caller));
  };

  public shared ({ caller }) func markNotificationRead(id : Nat) : async CommonTypes.Result<(), Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    NotifLib.markNotificationRead(notifState, caller, id);
  };

  public query ({ caller }) func getUnreadCount() : async Nat {
    if (caller.isAnonymous()) {
      return 0;
    };
    NotifLib.getUnreadCount(notifState, caller);
  };

  // Admin: returns the most recent notifications sent to the admin inbox (newest first, up to 50).
  public query ({ caller }) func getAdminNotifications() : async CommonTypes.Result<[NotifTypes.Notification], Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    #ok(NotifLib.getAdminNotifications(notifState));
  };

  // Admin: returns the count of unread admin notifications — used for the red badge.
  public query ({ caller }) func getUnreadAdminNotificationCount() : async CommonTypes.Result<Nat, Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    #ok(NotifLib.getUnreadAdminNotificationCount(notifState));
  };

  // Admin: marks a specific admin notification as read.
  public shared ({ caller }) func markAdminNotificationRead(id : Nat) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    NotifLib.markAdminNotificationRead(notifState, id);
  };
};
