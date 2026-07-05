import CommonTypes "common";

module {
  public type DiscountType = {
    #Percentage;
    #Fixed;
  };

  public type ReferralCode = {
    id : Nat;
    code : Text;
    discountType : DiscountType;
    discountValue : Float;
    maxUses : ?Nat;
    usageCount : Nat;
    isActive : Bool;
    createdAt : CommonTypes.Timestamp;
    expiresAt : ?CommonTypes.Timestamp;
  };

  public type ReferralCodeInput = {
    code : Text;
    discountType : DiscountType;
    discountValue : Float;
    maxUses : ?Nat;
    expiresAt : ?CommonTypes.Timestamp;
  };

  // Internal mutable referral state
  public type ReferralCodeInternal = {
    id : Nat;
    code : Text;
    discountType : DiscountType;
    discountValue : Float;
    maxUses : ?Nat;
    var usageCount : Nat;
    var isActive : Bool;
    createdAt : CommonTypes.Timestamp;
    expiresAt : ?CommonTypes.Timestamp;
  };
};
