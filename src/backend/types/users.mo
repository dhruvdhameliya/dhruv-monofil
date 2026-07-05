import CommonTypes "common";

module {
  public type EmployeeRole = {
    #ViewOnly;
    #OrderManager;
    #ProductManager;
    #FullAdmin;
  };

  public type UserRole = {
    #Customer;
    #Employee : EmployeeRole;
    #Admin;
  };

  // Internal mutable user state
  public type UserInternal = {
    id : Principal;
    var name : Text;
    var email : Text;
    var phone : Text;
    var addresses : [CommonTypes.Address];
    var role : UserRole;
    createdAt : CommonTypes.Timestamp;
    var lastLogin : CommonTypes.Timestamp;
    var nextAddressId : Nat;
    var lastSeen : CommonTypes.Timestamp;
  };

  // Shared user profile (API boundary)
  public type UserProfile = {
    id : Principal;
    name : Text;
    email : Text;
    phone : Text;
    addresses : [CommonTypes.Address];
    role : UserRole;
    createdAt : CommonTypes.Timestamp;
    lastLogin : CommonTypes.Timestamp;
  };

  // Shared active-user entry for the admin dashboard
  public type ActiveUserEntry = {
    id : Principal;
    name : Text;
    email : Text;
    role : Text;
    lastLogin : CommonTypes.Timestamp;
    lastSeen : CommonTypes.Timestamp;
  };
};
