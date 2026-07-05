import AccessControl "mo:caffeineai-authorization/access-control";
import SampleLib "../lib/samples";
import SampleTypes "../types/samples";
import CommonTypes "../types/common";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

mixin (
  accessControlState : AccessControl.AccessControlState,
  sampleState : SampleLib.State,
) {
  /// Any authenticated user: submit a sample spool request.
  public shared ({ caller }) func submitSampleRequest(
    input : SampleTypes.SampleRequestInput,
  ) : async CommonTypes.Result<Text, Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    SampleLib.submitSampleRequest(sampleState, caller, input, Time.now());
  };

  /// Customer: list their own sample requests.
  public shared query ({ caller }) func getMySampleRequests() : async [SampleTypes.SampleRequest] {
    if (caller.isAnonymous()) { return [] };
    SampleLib.getMySampleRequests(sampleState, caller);
  };

  /// Admin only: list all sample requests.
  public shared query ({ caller }) func getAllSampleRequests() : async [SampleTypes.SampleRequest] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    SampleLib.getAllSampleRequests(sampleState);
  };

  /// Admin only: update the status of a sample request.
  public shared ({ caller }) func updateSampleRequestStatus(
    id : Text,
    status : SampleTypes.SampleStatus,
  ) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    SampleLib.updateSampleRequestStatus(sampleState, id, status);
  };
};
