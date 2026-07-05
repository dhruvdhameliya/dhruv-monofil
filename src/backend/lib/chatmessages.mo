import Map "mo:core/Map";
import List "mo:core/List";
import ChatMsgTypes "../types/chatmessages";
import Time "mo:core/Time";
import Int "mo:core/Int";

module {
  public type State = {
    // Map from customerId (Text) to ordered list of messages
    threads : Map.Map<Text, List.List<ChatMsgTypes.ChatMessage>>;
    // Unread counts per thread (admin perspective)
    unread  : Map.Map<Text, Nat>;
    // Thread status per customerId
    status  : Map.Map<Text, Text>;
  };

  public func initState() : State {
    {
      threads = Map.empty<Text, List.List<ChatMsgTypes.ChatMessage>>();
      unread  = Map.empty<Text, Nat>();
      status  = Map.empty<Text, Text>();
    };
  };

  public func sendMessage(
    state        : State,
    customerId   : Text,
    customerName : Text,
    message      : Text,
    sender       : Text,
  ) : Text {
    let ts      = Time.now();
    let msgId   = customerId # "-" # ts.toText();
    let newMsg  : ChatMsgTypes.ChatMessage = {
      id           = msgId;
      customerId;
      customerName;
      message;
      sender;
      timestamp    = ts;
      status       = switch (state.status.get(customerId)) {
        case (?s) s;
        case null "bot_active";
      };
    };
    switch (state.threads.get(customerId)) {
      case (?thread) { thread.add(newMsg) };
      case null {
        let thread = List.empty<ChatMsgTypes.ChatMessage>();
        thread.add(newMsg);
        state.threads.add(customerId, thread);
      };
    };
    // Increment unread count only for customer/bot messages (not admin replies)
    if (sender != "admin") {
      let prev = switch (state.unread.get(customerId)) { case (?n) n; case null 0 };
      state.unread.add(customerId, prev + 1);
    };
    if (state.status.get(customerId) == null) {
      state.status.add(customerId, "bot_active");
    };
    msgId;
  };

  public func getThread(state : State, customerId : Text) : [ChatMsgTypes.ChatMessage] {
    switch (state.threads.get(customerId)) {
      case (?thread) thread.toArray();
      case null      [];
    };
  };

  public func getAllThreads(state : State) : [ChatMsgTypes.ChatThread] {
    let results = List.empty<ChatMsgTypes.ChatThread>();
    for ((customerId, thread) in state.threads.entries()) {
      let msgs = thread.toArray();
      if (msgs.size() > 0) {
        let lastMsg = msgs[msgs.size() - 1];
        let unread  = switch (state.unread.get(customerId)) { case (?n) n; case null 0 };
        let status  = switch (state.status.get(customerId)) { case (?s) s; case null "bot_active" };
        results.add({
          customerId;
          customerName  = lastMsg.customerName;
          lastMessage   = lastMsg.message;
          lastTimestamp = lastMsg.timestamp;
          unreadCount   = unread;
          status;
        });
      };
    };
    results.toArray();
  };

  public func adminReply(
    state      : State,
    customerId : Text,
    message    : Text,
  ) : Bool {
    switch (state.threads.get(customerId)) {
      case null false;
      case (?thread) {
        let ts    = Time.now();
        let msgId = customerId # "-admin-" # ts.toText();
        let statusNow = switch (state.status.get(customerId)) { case (?s) s; case null "bot_active" };
        thread.add({
          id           = msgId;
          customerId;
          customerName = "Admin";
          message;
          sender       = "admin";
          timestamp    = ts;
          status       = statusNow;
        });
        state.unread.add(customerId, 0);
        true;
      };
    };
  };

  public func escalateToAdmin(state : State, customerId : Text) : Bool {
    switch (state.threads.get(customerId)) {
      case null false;
      case (_) {
        state.status.add(customerId, "admin_required");
        true;
      };
    };
  };

  public func markResolved(state : State, customerId : Text) : Bool {
    switch (state.threads.get(customerId)) {
      case null false;
      case (_) {
        state.status.add(customerId, "resolved");
        true;
      };
    };
  };
};
