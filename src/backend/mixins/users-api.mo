import AccessControl "mo:caffeineai-authorization/access-control";
import UserLib "../lib/users";
import UserTypes "../types/users";
import CommonTypes "../types/common";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userState : UserLib.State,
) {
  public shared ({ caller }) func registerUser(name : Text, email : Text, phone : Text) : async CommonTypes.Result<(), Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated to register");
    };
    let result = UserLib.registerUser(userState, caller, name, email, phone);
    switch (result) {
      case (#ok(())) { UserLib.recordLogin(userState, caller) };
      case (#err(_)) {};
    };
    result;
  };

  // Called on every login to track the user's last-seen timestamp
  public shared ({ caller }) func recordUserLogin() : async CommonTypes.Result<(), Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    UserLib.recordLogin(userState, caller);
    UserLib.recordUserActivity(userState, caller, Time.now());
    #ok(());
  };

  public shared ({ caller }) func updateUserProfile(name : Text, phone : Text) : async CommonTypes.Result<(), Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    UserLib.updateUserProfile(userState, caller, name, phone);
  };

  public shared ({ caller }) func addAddress(input : CommonTypes.AddressInput) : async CommonTypes.Result<Nat, Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    UserLib.addAddress(userState, caller, input);
  };

  public shared ({ caller }) func updateAddress(id : Nat, input : CommonTypes.AddressInput) : async CommonTypes.Result<(), Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    UserLib.updateAddress(userState, caller, id, input);
  };

  public shared ({ caller }) func deleteAddress(id : Nat) : async CommonTypes.Result<(), Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    UserLib.deleteAddress(userState, caller, id);
  };

  public query ({ caller }) func getUserProfile() : async ?UserTypes.UserProfile {
    UserLib.getUserProfile(userState, caller);
  };

  public query ({ caller }) func getAllUsers() : async CommonTypes.Result<[UserTypes.UserProfile], Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    #ok(UserLib.getAllUsers(userState));
  };

  public query ({ caller }) func getActiveUsers() : async CommonTypes.Result<[UserTypes.ActiveUserEntry], Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    #ok(UserLib.getActiveUsers(userState));
  };

  // Heartbeat – any authenticated user calls this to register as 'active'.
  // Admin: retrieve activity log for a user (lastLogin + any profile events).
  public shared query ({ caller }) func getUserActivityLog(userId : Principal) : async [{ eventType : Text; timestamp : Int }] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    switch (UserLib.getUserProfile(userState, userId)) {
      case null { [] };
      case (?profile) {
        [{ eventType = "lastLogin"; timestamp = profile.lastLogin }];
      };
    };
  };

  // Heartbeat – any authenticated user calls this to register as 'active'.
  public shared ({ caller }) func ping() : async () {
    if (not caller.isAnonymous()) {
      UserLib.recordUserActivity(userState, caller, Time.now());
    };
  };

  public shared ({ caller }) func updateUserRole(userId : Principal, role : UserTypes.UserRole) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    UserLib.updateUserRole(userState, userId, role);
  };
  /// Admin-only: get all users with a given text role ("admin" | "manager" | "standard").
  public query ({ caller }) func getUsersByRole(role : Text) : async CommonTypes.Result<[UserTypes.UserProfile], Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    let all = UserLib.getAllUsers(userState);
    let filtered = all.filter(func(u) {
      switch (u.role) {
        case (#Admin)                     role == "admin";
        case (#Employee(#FullAdmin))      role == "admin";
        case (#Employee(#OrderManager))   role == "manager";
        case (#Employee(#ProductManager)) role == "manager";
        case (#Employee(#ViewOnly))       role == "manager";
        case (#Customer)                  role == "standard";
      };
    });
    #ok(filtered);
  };

  /// Returns the number of users seen within the last 5 minutes (active sessions).
  public query func getActiveSessionCount() : async Nat {
    let fiveMinNs : Int = 5 * 60 * 1_000_000_000;
    let cutoff    : Int = Time.now() - fiveMinNs;
    let active = UserLib.getActiveUsers(userState);
    var count = 0;
    for (a in active.vals()) {
      if (a.lastSeen >= cutoff) { count += 1 };
    };
    count;
  };

  /// Returns a count breakdown of users by role (admin | manager | standard).
  public query ({ caller }) func getRoleDistribution() : async CommonTypes.Result<{ admin : Nat; manager : Nat; standard : Nat }, Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    let all = UserLib.getAllUsers(userState);
    var adminCount    = 0;
    var managerCount  = 0;
    var standardCount = 0;
    for (u in all.vals()) {
      switch (u.role) {
        case (#Admin)                { adminCount    += 1 };
        case (#Employee(#FullAdmin)) { adminCount    += 1 };
        case (#Employee(_))          { managerCount  += 1 };
        case (#Customer)             { standardCount += 1 };
      };
    };
    #ok({ admin = adminCount; manager = managerCount; standard = standardCount });
  };
};
