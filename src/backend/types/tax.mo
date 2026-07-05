module {
  public type TaxOrderLine = {
    orderId : Text;
    date : Nat;
    taxableAmount : Nat;
    cgst : Nat;
    sgst : Nat;
    totalTax : Nat;
  };

  public type TaxSummary = {
    totalTaxableAmount : Nat;
    totalCGST : Nat;
    totalSGST : Nat;
    totalTax : Nat;
    orderCount : Nat;
    orders : [TaxOrderLine];
  };
};
