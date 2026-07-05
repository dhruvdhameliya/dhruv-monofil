import List "mo:core/List";
import Time "mo:core/Time";
import InquiryTypes "../types/inquiries";
import CommonTypes "../types/common";

module {
  public type State = {
    inquiries : List.List<InquiryTypes.BulkOrderInquiry>;
    counters : { var nextInquiryId : Nat };
  };

  public func initState() : State {
    {
      inquiries = List.empty<InquiryTypes.BulkOrderInquiry>();
      counters = { var nextInquiryId = 1 };
    };
  };

  public func submitBulkInquiry(state : State, _caller : Principal, input : InquiryTypes.BulkInquiryInput) : CommonTypes.Result<Nat, Text> {
    if (input.companyName.size() == 0) { return #err("Company name is required") };
    if (input.email.size() == 0) { return #err("Email is required") };
    let id = state.counters.nextInquiryId;
    state.counters.nextInquiryId += 1;
    let inquiry : InquiryTypes.BulkOrderInquiry = {
      id;
      companyName = input.companyName;
      contactName = input.contactName;
      email = input.email;
      phone = input.phone;
      requirements = input.requirements;
      status = #Pending;
      createdAt = Time.now();
    };
    state.inquiries.add(inquiry);
    #ok(id);
  };

  public func getBulkInquiries(state : State) : [InquiryTypes.BulkOrderInquiry] {
    state.inquiries.toArray();
  };

  public func updateInquiryStatus(state : State, id : Nat, status : InquiryTypes.InquiryStatus) : CommonTypes.Result<InquiryTypes.BulkOrderInquiry, Text> {
    var found : ?InquiryTypes.BulkOrderInquiry = null;
    state.inquiries.mapInPlace(
      func(inq) {
        if (inq.id == id) {
          let updated = { inq with status };
          found := ?updated;
          updated;
        } else { inq };
      }
    );
    switch (found) {
      case (?inq) { #ok(inq) };
      case null { #err("Inquiry not found") };
    };
  };
};
