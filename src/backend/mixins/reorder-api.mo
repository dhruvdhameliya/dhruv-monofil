import AccessControl "mo:caffeineai-authorization/access-control";
import ReorderLib "../lib/reorder";
import ReorderTypes "../types/reorder";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

mixin (
  accessControlState : AccessControl.AccessControlState,
  reorderState : ReorderLib.State,
) {
  /// System/admin only: set or update a user's reorder profile.
  public shared ({ caller }) func updateReorderProfile(
    targetUser : Principal,
    profile : ReorderTypes.ReorderProfile,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReorderLib.updateReorderProfile(reorderState, targetUser, profile);
  };

  /// Customer: retrieve their re-order reminder if run-out date is imminent.
  public shared ({ caller }) func getReorderReminder() : async ?ReorderTypes.ReorderReminder {
    if (caller.isAnonymous()) {
      return null;
    };
    ReorderLib.getReorderReminder(reorderState, caller, Time.now());
  };
};
