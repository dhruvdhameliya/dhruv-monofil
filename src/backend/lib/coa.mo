import Map "mo:core/Map";
import CommonTypes "../types/common";
import COATypes "../types/coa";

module {
  public type State = {
    coas : Map.Map<Text, COATypes.CertificateOfAuthenticity>;
  };

  public func initState() : State {
    { coas = Map.empty<Text, COATypes.CertificateOfAuthenticity>() };
  };

  public func addCOA(
    state : State,
    input : COATypes.COAInput,
    now : CommonTypes.Timestamp,
  ) : CommonTypes.Result<Text, Text> {
    switch (state.coas.get(input.batchNo)) {
      case (?_) { return #err("COA already exists for batch: " # input.batchNo) };
      case null {};
    };
    let coa : COATypes.CertificateOfAuthenticity = {
      batchNo = input.batchNo;
      productName = input.productName;
      yarnDiameter = input.yarnDiameter;
      tensileStrength = input.tensileStrength;
      materialComposition = input.materialComposition;
      pdfUrl = input.pdfUrl;
      createdAt = now;
    };
    state.coas.add(input.batchNo, coa);
    #ok(input.batchNo);
  };

  public func getCOAByBatchNo(
    state : State,
    batchNo : Text,
  ) : ?COATypes.CertificateOfAuthenticity {
    state.coas.get(batchNo);
  };
};
