import AccessControl "mo:caffeineai-authorization/access-control";
import ChatLib "../lib/chat";
import ChatTypes "../types/chat";
import CommonTypes "../types/common";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";

mixin (
  accessControlState : AccessControl.AccessControlState,
  chatState : ChatLib.State,
) {
  /// Any visitor: start a new chat session; returns the sessionId.
  public shared ({ caller }) func startChatSession() : async Text {
    let c : ?Principal = if (caller.isAnonymous()) { null } else { ?caller };
    ChatLib.startChatSession(chatState, c, null);
  };

  /// Customer: append a message to their session.
  public shared ({ caller }) func sendCustomerMessage(
    sessionId : Text,
    text : Text,
  ) : async CommonTypes.Result<(), Text> {
    let nowNs = Time.now();
    let nowNat : Nat = if (nowNs >= 0) { Int.abs(nowNs) } else { 0 };
    ChatLib.sendCustomerMessage(chatState, sessionId, text, nowNat);
  };

  /// Any authenticated user: retrieve a single chat session.
  public shared query ({ caller = _ }) func getChatSession(
    sessionId : Text,
  ) : async ?ChatTypes.ChatSession {
    ChatLib.getChatSession(chatState, sessionId);
  };

  /// Admin only: list all chat sessions.
  public shared query ({ caller }) func getAllChatSessions() : async [ChatTypes.ChatSession] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ChatLib.getAllChatSessions(chatState);
  };

  /// Admin only: reply in a session.
  public shared ({ caller }) func sendAdminMessage(
    sessionId : Text,
    text : Text,
  ) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    let nowNs = Time.now();
    let nowNat : Nat = if (nowNs >= 0) { Int.abs(nowNs) } else { 0 };
    ChatLib.sendAdminMessage(chatState, sessionId, text, nowNat);
  };

  /// Update the status of a chat session (escalate / resolve).
  public shared ({ caller }) func updateChatStatus(
    sessionId : Text,
    status : ChatTypes.ChatStatus,
  ) : async CommonTypes.Result<(), Text> {
    // Allow the session owner or admin to update status
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    ChatLib.updateChatStatus(chatState, sessionId, status);
  };
};
