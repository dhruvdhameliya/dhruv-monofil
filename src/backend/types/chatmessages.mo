import CommonTypes "common";

module {
  // Individual chat message within a customer support thread
  public type ChatMessage = {
    id           : Text;
    customerId   : Text;
    customerName : Text;
    message      : Text;
    sender       : Text;  // "bot" | "customer" | "admin"
    timestamp    : Int;
    status       : Text;  // "bot_active" | "admin_required" | "resolved"
  };

  // Thread summary shown in the admin sidebar
  public type ChatThread = {
    customerId   : Text;
    customerName : Text;
    lastMessage  : Text;
    lastTimestamp : CommonTypes.Timestamp;
    unreadCount  : Nat;
    status       : Text;  // "bot_active" | "admin_required" | "resolved"
  };
};
