import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ReferralLib "../lib/referrals";
import ReferralTypes "../types/referrals";
import CommonTypes "../types/common";
import UserLib "../lib/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  referralState : ReferralLib.State,
  userState : UserLib.State,
) {
  public shared ({ caller }) func createReferralCode(input : ReferralTypes.ReferralCodeInput) : async CommonTypes.Result<Text, Text> {
    let isExtAdmin = AccessControl.isAdmin(accessControlState, caller);
    let isUserAdmin = switch (UserLib.getUserProfile(userState, caller)) {
      case (?p) { p.role == #Admin };
      case null { false };
    };
    if (not isExtAdmin and not isUserAdmin) {
      return #err("Unauthorized: Admin only");
    };
    ReferralLib.createReferralCode(referralState, input);
  };

  public query func validateReferralCode(code : Text) : async ?ReferralTypes.ReferralCode {
    ReferralLib.validateReferralCode(referralState, code);
  };

  public shared ({ caller }) func applyReferralCode(code : Text, orderTotal : Float) : async CommonTypes.Result<Float, Text> {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      return #err("Unauthorized");
    };
    ReferralLib.applyReferralCode(referralState, code, orderTotal);
  };

  public query ({ caller }) func getReferralCodes() : async [ReferralTypes.ReferralCode] {
    let isExtAdmin = AccessControl.isAdmin(accessControlState, caller);
    let isUserAdmin = switch (UserLib.getUserProfile(userState, caller)) {
      case (?p) { p.role == #Admin };
      case null { false };
    };
    if (not isExtAdmin and not isUserAdmin) {
      Runtime.trap("Unauthorized: Admin only");
    };
    ReferralLib.getReferralCodes(referralState);
  };
};
