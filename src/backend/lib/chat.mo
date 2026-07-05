import Map "mo:core/Map";
import ChatTypes "../types/chat";
import CommonTypes "../types/common";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Order "mo:core/Order";
import List "mo:core/List";

module {
  public type State = {
    sessions : Map.Map<Text, ChatTypes.ChatSession>;
    nextSessionId : { var value : Nat };
  };

  public func initState() : State {
    {
      sessions = Map.empty<Text, ChatTypes.ChatSession>();
      nextSessionId = { var value = 0 };
    };
  };

  public func startChatSession(
    state : State,
    caller : ?Principal,
    customerName : ?Text,
  ) : Text {
    let id = state.nextSessionId.value;
    state.nextSessionId.value += 1;
    let sessionId = "CHAT-" # id.toText();
    let session : ChatTypes.ChatSession = {
      sessionId;
      customerId = caller;
      customerName;
      status = #BotActive;
      messages = [];
      lastUpdated = 0;
    };
    state.sessions.add(sessionId, session);
    sessionId;
  };

  public func sendCustomerMessage(
    state : State,
    sessionId : Text,
    text : Text,
    now : Nat,
  ) : CommonTypes.Result<(), Text> {
    switch (state.sessions.get(sessionId)) {
      case null { #err("Session not found: " # sessionId) };
      case (?session) {
        let msgId = sessionId # "-C-" # now.toText();
        let msg : ChatTypes.ChatMessage = {
          id = msgId;
          sessionId;
          fromCustomer = true;
          text;
          timestamp = now;
          isAI = false;
        };
        let updated : ChatTypes.ChatSession = {
          session with
          messages = session.messages.concat([msg]);
          lastUpdated = now;
        };
        state.sessions.add(sessionId, updated);
        #ok(());
      };
    };
  };

  public func getChatSession(
    state : State,
    sessionId : Text,
  ) : ?ChatTypes.ChatSession {
    state.sessions.get(sessionId);
  };

  public func getAllChatSessions(
    state : State,
  ) : [ChatTypes.ChatSession] {
    let result = List.empty<ChatTypes.ChatSession>();
    for ((_, s) in state.sessions.entries()) {
      result.add(s);
    };
    // Sort descending by lastUpdated
    let arr = result.toArray();
    arr.sort(func(a : ChatTypes.ChatSession, b : ChatTypes.ChatSession) : Order.Order {
      if (b.lastUpdated > a.lastUpdated) { #less }
      else if (b.lastUpdated < a.lastUpdated) { #greater }
      else { #equal };
    });
  };

  public func sendAdminMessage(
    state : State,
    sessionId : Text,
    text : Text,
    now : Nat,
  ) : CommonTypes.Result<(), Text> {
    switch (state.sessions.get(sessionId)) {
      case null { #err("Session not found: " # sessionId) };
      case (?session) {
        let msgId = sessionId # "-A-" # now.toText();
        let msg : ChatTypes.ChatMessage = {
          id = msgId;
          sessionId;
          fromCustomer = false;
          text;
          timestamp = now;
          isAI = false;
        };
        let updated : ChatTypes.ChatSession = {
          session with
          messages = session.messages.concat([msg]);
          lastUpdated = now;
        };
        state.sessions.add(sessionId, updated);
        #ok(());
      };
    };
  };

  public func updateChatStatus(
    state : State,
    sessionId : Text,
    status : ChatTypes.ChatStatus,
  ) : CommonTypes.Result<(), Text> {
    switch (state.sessions.get(sessionId)) {
      case null { #err("Session not found: " # sessionId) };
      case (?session) {
        let updated : ChatTypes.ChatSession = { session with status };
        state.sessions.add(sessionId, updated);
        #ok(());
      };
    };
  };
};
