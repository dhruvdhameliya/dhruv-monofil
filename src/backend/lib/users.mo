import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import UserTypes "../types/users";
import CommonTypes "../types/common";
import Int "mo:core/Int";
import Debug "mo:core/Debug";

module {
  public type State = {
    users : Map.Map<Principal, UserTypes.UserInternal>;
  };

  public func initState() : State {
    { users = Map.empty<Principal, UserTypes.UserInternal>() };
  };

  func toProfile(u : UserTypes.UserInternal) : UserTypes.UserProfile {
    {
      id = u.id;
      name = u.name;
      email = u.email;
      phone = u.phone;
      addresses = u.addresses;
      role = u.role;
      createdAt = u.createdAt;
      lastLogin = u.lastLogin;
    };
  };

  public func registerUser(state : State, caller : Principal, name : Text, email : Text, phone : Text) : CommonTypes.Result<(), Text> {
    if (caller.isAnonymous()) { return #err("Must be authenticated") };
    switch (state.users.get(caller)) {
      case (?_) { return #err("User already registered") };
      case null {};
    };
    let now = Time.now();
    let user : UserTypes.UserInternal = {
      id = caller;
      var name;
      var email;
      var phone;
      var addresses = [];
      var role = #Customer;
      createdAt = now;
      var lastLogin = now;
      var nextAddressId = 1;
      var lastSeen = now;
    };
    state.users.add(caller, user);
    #ok(());
  };

  public func updateUserProfile(state : State, caller : Principal, name : Text, phone : Text) : CommonTypes.Result<(), Text> {
    switch (state.users.get(caller)) {
      case (?u) {
        u.name := name;
        u.phone := phone;
        #ok(());
      };
      case null {
        // Auto-register (upsert) on first profile update
        let now = Time.now();
        let user : UserTypes.UserInternal = {
          id = caller;
          var name;
          var email = "";
          var phone;
          var addresses = [];
          var role = #Customer;
          createdAt = now;
          var lastLogin = now;
          var nextAddressId = 1;
          var lastSeen = now;
        };
        state.users.add(caller, user);
        #ok(());
      };
    };
  };

  public func addAddress(state : State, caller : Principal, input : CommonTypes.AddressInput) : CommonTypes.Result<Nat, Text> {
    switch (state.users.get(caller)) {
      case (?u) {
        let id = u.nextAddressId;
        u.nextAddressId += 1;
        let newAddr : CommonTypes.Address = { id; name = input.name; phone = input.phone; line1 = input.line1; line2 = input.line2; city = input.city; state = input.state; pincode = input.pincode; isDefault = input.isDefault };
        // If isDefault, clear previous defaults
        if (input.isDefault) {
          let updated = List.fromArray<CommonTypes.Address>(u.addresses);
          updated.mapInPlace(func(a) { { a with isDefault = false } });
          updated.add(newAddr);
          u.addresses := updated.toArray();
        } else {
          let updated = List.fromArray<CommonTypes.Address>(u.addresses);
          // Auto-set first address as default
          if (updated.isEmpty()) {
            updated.add({ newAddr with isDefault = true });
          } else {
            updated.add(newAddr);
          };
          u.addresses := updated.toArray();
        };
        #ok(id);
      };
      case null { #err("User not registered") };
    };
  };

  public func updateAddress(state : State, caller : Principal, id : Nat, input : CommonTypes.AddressInput) : CommonTypes.Result<(), Text> {
    switch (state.users.get(caller)) {
      case (?u) {
        let list = List.fromArray<CommonTypes.Address>(u.addresses);
        var found = false;
        list.mapInPlace(
          func(a) {
            if (a.id == id) {
              found := true;
              { id; name = input.name; phone = input.phone; line1 = input.line1; line2 = input.line2; city = input.city; state = input.state; pincode = input.pincode; isDefault = input.isDefault };
            } else if (input.isDefault) {
              { a with isDefault = false };
            } else { a };
          }
        );
        if (not found) { return #err("Address not found") };
        u.addresses := list.toArray();
        #ok(());
      };
      case null { #err("User not registered") };
    };
  };

  public func deleteAddress(state : State, caller : Principal, id : Nat) : CommonTypes.Result<(), Text> {
    switch (state.users.get(caller)) {
      case (?u) {
        let list = List.fromArray<CommonTypes.Address>(u.addresses);
        let before = list.size();
        u.addresses := list.filter(func(a) { a.id != id }).toArray();
        if (u.addresses.size() == before) { return #err("Address not found") };
        #ok(());
      };
      case null { #err("User not registered") };
    };
  };

  public func getUserProfile(state : State, caller : Principal) : ?UserTypes.UserProfile {
    switch (state.users.get(caller)) {
      case (?u) { ?toProfile(u) };
      case null { null };
    };
  };

  public func getAllUsers(state : State) : [UserTypes.UserProfile] {
    let result = List.empty<UserTypes.UserProfile>();
    for ((_, u) in state.users.entries()) {
      result.add(toProfile(u));
    };
    result.toArray();
  };

  public func updateUserRole(state : State, userId : Principal, role : UserTypes.UserRole) : CommonTypes.Result<(), Text> {
    switch (state.users.get(userId)) {
      case (?u) {
        u.role := role;
        #ok(());
      };
      case null { #err("User not found") };
    };
  };

  public func recordLogin(state : State, caller : Principal) {
    switch (state.users.get(caller)) {
      case (?u) { u.lastLogin := Time.now() };
      case null {};
    };
  };

  public func getUserCount(state : State) : Nat {
    state.users.size();
  };

  public func getActiveUsers(state : State) : [UserTypes.ActiveUserEntry] {
    // Consider users active if they were seen in the last 5 minutes
    let threshold : Int = Time.now() - 5 * 60 * 1_000_000_000;
    let result = List.empty<UserTypes.ActiveUserEntry>();
    for ((_, u) in state.users.entries()) {
      if (u.lastSeen >= threshold) {
        result.add({ id = u.id; name = u.name; email = u.email; role = debug_show(u.role); lastLogin = u.lastLogin; lastSeen = u.lastSeen });
      };
    };
    result.toArray();
  };

  // Update the lastSeen timestamp for a given principal (heartbeat/ping).
  public func recordUserActivity(state : State, who : Principal, ts : Int) {
    switch (state.users.get(who)) {
      case (?u) { u.lastSeen := ts };
      case null {};
    };
  };

  public func findUserByEmail(state : State, email : Text) : ?Principal {
    var found : ?Principal = null;
    for ((p, u) in state.users.entries()) {
      if (u.email == email) {
        found := ?p;
      };
    };
    found;
  };
};
