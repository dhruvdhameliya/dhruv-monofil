import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import ProductLib "../lib/products";
import ProductTypes "../types/products";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  productState : ProductLib.State,
) {
  public query func getProducts() : async [ProductTypes.ProductWithTiers] {
    ProductLib.getProducts(productState);
  };

  public query func getProduct(id : Nat) : async ?ProductTypes.ProductWithTiers {
    ProductLib.getProduct(productState, id);
  };

  public shared ({ caller }) func createProduct(input : ProductTypes.ProductInput) : async CommonTypes.Result<Nat, Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    ProductLib.createProduct(productState, input);
  };

  public shared ({ caller }) func updateProduct(id : Nat, input : ProductTypes.ProductInput) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    ProductLib.updateProduct(productState, id, input);
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    ProductLib.deleteProduct(productState, id);
  };

  public shared ({ caller }) func setBulkPricingTiers(productId : Nat, tiers : [ProductTypes.TierInput]) : async CommonTypes.Result<(), Text> {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return #err("Unauthorized: Admin only");
    };
    ProductLib.setBulkPricingTiers(productState, productId, tiers);
  };
};
