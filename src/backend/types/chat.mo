module {
  public type ChatStatus = {
    #BotActive;
    #AdminRequired;
    #Resolved;
  };

  public type ChatMessage = {
    id : Text;
    sessionId : Text;
    fromCustomer : Bool;
    text : Text;
    timestamp : Nat;
    isAI : Bool;
  };

  public type ChatSession = {
    sessionId : Text;
    customerId : ?Principal;
    customerName : ?Text;
    status : ChatStatus;
    messages : [ChatMessage];
    lastUpdated : Nat;
  };
};
