import Map "mo:core/Map";
import List "mo:core/List";
import CommonTypes "../types/common";
import SampleTypes "../types/samples";
import Nat "mo:core/Nat";

module {
  public type State = {
    requests : Map.Map<Text, SampleTypes.SampleRequest>;
    nextId : { var value : Nat };
  };

  public func initState() : State {
    {
      requests = Map.empty<Text, SampleTypes.SampleRequest>();
      nextId = { var value = 0 };
    };
  };

  public func submitSampleRequest(
    state : State,
    caller : Principal,
    input : SampleTypes.SampleRequestInput,
    now : CommonTypes.Timestamp,
  ) : CommonTypes.Result<Text, Text> {
    let id = state.nextId.value;
    state.nextId.value += 1;
    let requestId = "SMPL-" # id.toText();
    let req : SampleTypes.SampleRequest = {
      requestId;
      customerId = caller;
      productId = input.productId;
      targetApplication = input.targetApplication;
      colorCodeRef = input.colorCodeRef;
      shippingAddress = input.shippingAddress;
      status = #Pending;
      createdAt = now;
    };
    state.requests.add(requestId, req);
    #ok(requestId);
  };

  public func getMySampleRequests(
    state : State,
    caller : Principal,
  ) : [SampleTypes.SampleRequest] {
    let result = List.empty<SampleTypes.SampleRequest>();
    for ((_, req) in state.requests.entries()) {
      if (req.customerId == caller) { result.add(req) };
    };
    result.toArray();
  };

  public func getAllSampleRequests(
    state : State,
  ) : [SampleTypes.SampleRequest] {
    let result = List.empty<SampleTypes.SampleRequest>();
    for ((_, req) in state.requests.entries()) {
      result.add(req);
    };
    result.toArray();
  };

  public func updateSampleRequestStatus(
    state : State,
    id : Text,
    status : SampleTypes.SampleStatus,
  ) : CommonTypes.Result<(), Text> {
    switch (state.requests.get(id)) {
      case null { #err("Sample request not found: " # id) };
      case (?req) {
        let updated : SampleTypes.SampleRequest = { req with status };
        state.requests.add(id, updated);
        #ok(());
      };
    };
  };
};
