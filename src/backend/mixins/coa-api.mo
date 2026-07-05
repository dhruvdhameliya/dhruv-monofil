import AccessControl "mo:caffeineai-authorization/access-control";
import COALib "../lib/coa";
import COATypes "../types/coa";
import CommonTypes "../types/common";
import Time "mo:core/Time";

mixin (
  accessControlState : AccessControl.AccessControlState,
  coaState : COALib.State,
) {
  /// Admin only: add a Certificate of Authenticity record.
  public shared ({ caller }) func addCOA(
    input : COATypes.COAInput,
  ) : async CommonTypes.Result<Text, Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    COALib.addCOA(coaState, input, Time.now());
  };

  /// Any authenticated user: look up a COA by batch number.
  public shared query ({ caller = _ }) func getCOAByBatchNo(
    batchNo : Text,
  ) : async ?COATypes.CertificateOfAuthenticity {
    COALib.getCOAByBatchNo(coaState, batchNo);
  };
};
