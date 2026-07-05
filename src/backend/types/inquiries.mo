import CommonTypes "common";

module {
  public type InquiryStatus = {
    #Pending;
    #Contacted;
    #Closed;
  };

  public type BulkOrderInquiry = {
    id : Nat;
    companyName : Text;
    contactName : Text;
    email : Text;
    phone : Text;
    requirements : Text;
    status : InquiryStatus;
    createdAt : CommonTypes.Timestamp;
  };

  public type BulkInquiryInput = {
    companyName : Text;
    contactName : Text;
    email : Text;
    phone : Text;
    requirements : Text;
  };
};
