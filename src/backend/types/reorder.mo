module {
  public type ReorderItem = {
    productId : Text;
    quantity : Nat;
  };

  // Stored per-user reorder profile
  public type ReorderProfile = {
    lastOrderItems : [ReorderItem];
    avgOrderIntervalDays : Nat;
    predictedRunOutDate : ?Nat;
  };

  // Reminder surfaced to the customer when near run-out
  public type ReorderReminder = {
    productName : Text;
    daysUntilRunOut : Int;
    lastOrderItems : [ReorderItem];
  };
};
