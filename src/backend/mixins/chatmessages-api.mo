import AccessControl "mo:caffeineai-authorization/access-control";
import ChatMsgLib "../lib/chatmessages";
import ChatMsgTypes "../types/chatmessages";

mixin (
  accessControlState : AccessControl.AccessControlState,
  chatMsgState       : ChatMsgLib.State,
) {
  /// Customer (or bot) posts a new message into the thread.
  /// Returns the generated message ID.
  public shared ({ caller }) func sendChatMessage(
    customerId   : Text,
    customerName : Text,
    message      : Text,
    sender       : Text,
  ) : async Text {
    ignore caller;
    ChatMsgLib.sendMessage(chatMsgState, customerId, customerName, message, sender);
  };

  /// Returns the full message history for a given customer thread.
  public query ({ caller }) func getChatThread(customerId : Text) : async [ChatMsgTypes.ChatMessage] {
    ignore caller;
    ChatMsgLib.getThread(chatMsgState, customerId);
  };

  /// Admin-only: returns a summary list of all active threads.
  public query ({ caller }) func getAllChatThreads() : async [ChatMsgTypes.ChatThread] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return [];
    };
    ChatMsgLib.getAllThreads(chatMsgState);
  };

  /// Admin-only: post a reply into a customer's thread.
  public shared ({ caller }) func adminReplyToChat(customerId : Text, message : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return false;
    };
    ChatMsgLib.adminReply(chatMsgState, customerId, message);
  };

  /// Escalates a thread from bot_active to admin_required state.
  public shared ({ caller }) func escalateChatToAdmin(customerId : Text) : async Bool {
    ignore caller;
    ChatMsgLib.escalateToAdmin(chatMsgState, customerId);
  };

  /// Admin-only: mark a customer support thread as resolved.
  public shared ({ caller }) func markThreadResolved(customerId : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return false;
    };
    ChatMsgLib.markResolved(chatMsgState, customerId);
  };
};
