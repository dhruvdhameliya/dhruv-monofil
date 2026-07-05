import CommonTypes "common";

module {
  public type SampleStatus = {
    #Pending;
    #Processing;
    #Dispatched;
    #Delivered;
  };

  public type SampleRequest = {
    requestId : Text;
    customerId : Principal;
    productId : Text;
    targetApplication : Text;
    colorCodeRef : ?Text;
    shippingAddress : Text;
    status : SampleStatus;
    createdAt : CommonTypes.Timestamp;
  };

  public type SampleRequestInput = {
    productId : Text;
    targetApplication : Text;
    colorCodeRef : ?Text;
    shippingAddress : Text;
  };
};
