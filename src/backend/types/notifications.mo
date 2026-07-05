import CommonTypes "common";

module {
  public type NotificationInternal = {
    id : Nat;
    userId : Principal;
    title : Text;
    message : Text;
    var isRead : Bool;
    createdAt : CommonTypes.Timestamp;
    orderId : ?Nat;
  };

  public type Notification = {
    id : Nat;
    userId : Principal;
    title : Text;
    message : Text;
    isRead : Bool;
    createdAt : CommonTypes.Timestamp;
    orderId : ?Nat;
  };
};
