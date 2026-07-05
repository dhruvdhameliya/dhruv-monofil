import AccessControl "mo:caffeineai-authorization/access-control";
import InquiryLib "../lib/inquiries";
import InquiryTypes "../types/inquiries";
import UserLib "../lib/users";
import NotifLib "../lib/notifications";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  inquiryState : InquiryLib.State,
  userState : UserLib.State,
  notifState : NotifLib.State,
) {
  // Any visitor (anonymous or logged-in) can submit a bulk inquiry
  public shared ({ caller }) func submitBulkInquiry(input : InquiryTypes.BulkInquiryInput) : async CommonTypes.Result<Nat, Text> {
    InquiryLib.submitBulkInquiry(inquiryState, caller, input);
  };

  public query ({ caller }) func getBulkInquiries() : async CommonTypes.Result<[InquiryTypes.BulkOrderInquiry], Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    #ok(InquiryLib.getBulkInquiries(inquiryState));
  };

  public shared ({ caller }) func updateInquiryStatus(id : Nat, status : InquiryTypes.InquiryStatus) : async CommonTypes.Result<InquiryTypes.BulkOrderInquiry, Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    let result = InquiryLib.updateInquiryStatus(inquiryState, id, status);
    switch (result) {
      case (#ok(inq)) {
        // Notify via email-based lookup
        switch (UserLib.findUserByEmail(userState, inq.email)) {
          case (?userId) {
            let statusMsg = switch (status) {
              case (#Contacted) { "Our team has contacted you regarding your bulk inquiry." };
              case (#Closed) { "Your bulk order inquiry has been closed. Thank you for your interest!" };
              case (#Pending) { "Your bulk order inquiry status has been updated." };
            };
            NotifLib.sendNotification(
              notifState,
              userId,
              "Bulk Inquiry Update: " # inq.companyName,
              statusMsg,
              null,
            );
          };
          case null {};
        };
        #ok(inq);
      };
      case (#err(e)) { #err(e) };
    };
  };
};
