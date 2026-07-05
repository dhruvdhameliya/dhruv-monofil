import OrderTypes "../types/orders";
import TaxTypes "../types/tax";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Float "mo:core/Float";

module {
  public func getTaxSummary(
    orders : List.List<OrderTypes.Order>,
    from : Nat,
    to : Nat,
  ) : TaxTypes.TaxSummary {
    let lines = List.empty<TaxTypes.TaxOrderLine>();
    var totalTaxableAmount : Nat = 0;
    var totalCGST : Nat = 0;
    var totalSGST : Nat = 0;
    var orderCount : Nat = 0;
    for (order in orders.values()) {
      let createdAt = order.createdAt;
      // createdAt is Int (nanoseconds); compare as Int vs Nat bounds
      let createdNat : Nat = if (createdAt >= 0) { Int.abs(createdAt) } else { 0 };
      if (createdNat >= from and createdNat <= to) {
        var lineTaxable : Nat = 0;
        for (item in order.items.values()) {
          let itemTotal : Nat = Int.abs((item.pricePerKg * item.quantityKg).toInt());
          lineTaxable += itemTotal;
        };
        let cgst = lineTaxable * 9 / 100;
        let sgst = lineTaxable * 9 / 100;
        let totalTax = cgst + sgst;
        lines.add({
          orderId = order.id.toText();
          date = createdNat;
          taxableAmount = lineTaxable;
          cgst;
          sgst;
          totalTax;
        });
        totalTaxableAmount += lineTaxable;
        totalCGST += cgst;
        totalSGST += sgst;
        orderCount += 1;
      };
    };
    {
      totalTaxableAmount;
      totalCGST;
      totalSGST;
      totalTax = totalCGST + totalSGST;
      orderCount;
      orders = lines.toArray();
    };
  };
};
