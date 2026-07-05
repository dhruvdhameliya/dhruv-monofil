import CommonTypes "common";

module {
  // Certificate of Authenticity for a product batch
  public type CertificateOfAuthenticity = {
    batchNo : Text;
    productName : Text;
    yarnDiameter : Text;
    tensileStrength : Text;
    materialComposition : Text;
    pdfUrl : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type COAInput = {
    batchNo : Text;
    productName : Text;
    yarnDiameter : Text;
    tensileStrength : Text;
    materialComposition : Text;
    pdfUrl : Text;
  };
};
