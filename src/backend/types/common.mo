import Storage "mo:caffeineai-object-storage/Storage";

module {
  // Cross-cutting scalar types
  public type Timestamp = Int;

  // Input types for address creation/update
  public type AddressInput = {
    name : Text;
    phone : Text;
    line1 : Text;
    line2 : Text;
    city : Text;
    state : Text;
    pincode : Text;
    isDefault : Bool;
  };

  // Shared address record (immutable, API boundary)
  public type Address = {
    id : Nat;
    name : Text;
    phone : Text;
    line1 : Text;
    line2 : Text;
    city : Text;
    state : Text;
    pincode : Text;
    isDefault : Bool;
  };

  // Product specs
  public type ProductSpecs = {
    diameter : Text;
    tensileStrength : Text;
    material : Text;
    color : Text;
    surfaceFinish : Text;
  };

  // Product image reference (ExternalBlob from object-storage)
  public type ProductImage = Storage.ExternalBlob;

  // Result shorthand
  public type Result<T, E> = { #ok : T; #err : E };
};
