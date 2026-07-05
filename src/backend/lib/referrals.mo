import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import ReferralTypes "../types/referrals";
import CommonTypes "../types/common";

module {
  public type State = {
    referrals : Map.Map<Text, ReferralTypes.ReferralCodeInternal>;
    counters : { var nextReferralId : Nat };
  };

  public func initState() : State {
    {
      referrals = Map.empty<Text, ReferralTypes.ReferralCodeInternal>();
      counters = { var nextReferralId = 1 };
    };
  };

  func toShared(r : ReferralTypes.ReferralCodeInternal) : ReferralTypes.ReferralCode {
    {
      id = r.id;
      code = r.code;
      discountType = r.discountType;
      discountValue = r.discountValue;
      maxUses = r.maxUses;
      usageCount = r.usageCount;
      isActive = r.isActive;
      createdAt = r.createdAt;
      expiresAt = r.expiresAt;
    };
  };

  public func createReferralCode(state : State, input : ReferralTypes.ReferralCodeInput) : CommonTypes.Result<Text, Text> {
    if (input.code.size() == 0) { return #err("Code cannot be empty") };
    switch (state.referrals.get(input.code)) {
      case (?_) { return #err("Code already exists") };
      case null {};
    };
    let id = state.counters.nextReferralId;
    state.counters.nextReferralId += 1;
    let rc : ReferralTypes.ReferralCodeInternal = {
      id;
      code = input.code;
      discountType = input.discountType;
      discountValue = input.discountValue;
      maxUses = input.maxUses;
      var usageCount = 0;
      var isActive = true;
      createdAt = Time.now();
      expiresAt = input.expiresAt;
    };
    state.referrals.add(input.code, rc);
    #ok(input.code);
  };

  public func validateReferralCode(state : State, code : Text) : ?ReferralTypes.ReferralCode {
    switch (state.referrals.get(code)) {
      case (?r) {
        if (not r.isActive) { return null };
        switch (r.maxUses) {
          case (?maxU) { if (r.usageCount >= maxU) { return null } };
          case null {};
        };
        switch (r.expiresAt) {
          case (?exp) { if (Time.now() > exp) { return null } };
          case null {};
        };
        ?toShared(r);
      };
      case null { null };
    };
  };

  // Returns the discount amount to subtract from an order total
  public func applyReferralCode(state : State, code : Text, orderTotal : Float) : CommonTypes.Result<Float, Text> {
    switch (state.referrals.get(code)) {
      case null { return #err("Referral code not found") };
      case (?r) {
        if (not r.isActive) { return #err("Referral code is inactive") };
        switch (r.maxUses) {
          case (?maxU) { if (r.usageCount >= maxU) { return #err("Referral code usage limit reached") } };
          case null {};
        };
        switch (r.expiresAt) {
          case (?exp) { if (Time.now() > exp) { return #err("Referral code has expired") } };
          case null {};
        };
        r.usageCount += 1;
        let discount = switch (r.discountType) {
          case (#Percentage) { orderTotal * r.discountValue / 100.0 };
          case (#Fixed) { r.discountValue };
        };
        #ok(discount);
      };
    };
  };

  public func getReferralCodes(state : State) : [ReferralTypes.ReferralCode] {
    let result = List.empty<ReferralTypes.ReferralCode>();
    for ((_, r) in state.referrals.entries()) {
      result.add(toShared(r));
    };
    result.toArray();
  };
};
