import CommonTypes "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type ProductId = Nat;

  // Internal mutable product state
  public type ProductInternal = {
    id : ProductId;
    var name : Text;
    var description : Text;
    var specs : CommonTypes.ProductSpecs;
    var pricePerKg : Float;
    var stockKg : Float;
    var imageBlobs : [Storage.ExternalBlob];
    var isActive : Bool;
    createdAt : CommonTypes.Timestamp;
  };

  // Shared product (API boundary — no var fields, no mutable containers)
  public type Product = {
    id : ProductId;
    name : Text;
    description : Text;
    specs : CommonTypes.ProductSpecs;
    pricePerKg : Float;
    stockKg : Float;
    imageBlobs : [Storage.ExternalBlob];
    isActive : Bool;
    createdAt : CommonTypes.Timestamp;
  };

  public type BulkPricingTier = {
    id : Nat;
    productId : ProductId;
    minKg : Float;
    pricePerKg : Float;
  };

  public type ProductWithTiers = {
    product : Product;
    tiers : [BulkPricingTier];
  };

  public type ProductInput = {
    name : Text;
    description : Text;
    specs : CommonTypes.ProductSpecs;
    pricePerKg : Float;
    stockKg : Float;
    imageBlobs : [Storage.ExternalBlob];
    isActive : Bool;
  };

  public type TierInput = {
    minKg : Float;
    pricePerKg : Float;
  };

  public type ProductSummary = {
    id : ProductId;
    name : Text;
    stockKg : Float;
    pricePerKg : Float;
  };
};
