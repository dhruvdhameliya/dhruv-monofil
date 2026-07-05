import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import ProductTypes "../types/products";
import CommonTypes "../types/common";

module {
  public type State = {
    products : Map.Map<ProductTypes.ProductId, ProductTypes.ProductInternal>;
    bulkTiers : Map.Map<ProductTypes.ProductId, List.List<ProductTypes.BulkPricingTier>>;
    counters : { var nextProductId : Nat; var nextTierId : Nat };
    init : { var seeded : Bool };
  };

  public func initState() : State {
    {
      products = Map.empty<ProductTypes.ProductId, ProductTypes.ProductInternal>();
      bulkTiers = Map.empty<ProductTypes.ProductId, List.List<ProductTypes.BulkPricingTier>>();
      counters = { var nextProductId = 1; var nextTierId = 1 };
      init = { var seeded = false };
    };
  };

  func toPublic(p : ProductTypes.ProductInternal) : ProductTypes.Product {
    {
      id = p.id;
      name = p.name;
      description = p.description;
      specs = p.specs;
      pricePerKg = p.pricePerKg;
      stockKg = p.stockKg;
      imageBlobs = p.imageBlobs;
      isActive = p.isActive;
      createdAt = p.createdAt;
    };
  };

  func getTiersForProduct(state : State, productId : ProductTypes.ProductId) : [ProductTypes.BulkPricingTier] {
    switch (state.bulkTiers.get(productId)) {
      case (?tList) { tList.toArray() };
      case null { [] };
    };
  };

  func addSampleProduct(
    state : State,
    name : Text,
    description : Text,
    specs : CommonTypes.ProductSpecs,
    pricePerKg : Float,
    stockKg : Float,
    tiers : [(Float, Float)],
  ) {
    let id = state.counters.nextProductId;
    state.counters.nextProductId += 1;
    let product : ProductTypes.ProductInternal = {
      id;
      var name;
      var description;
      var specs;
      var pricePerKg;
      var stockKg;
      var imageBlobs = [];
      var isActive = true;
      createdAt = Time.now();
    };
    state.products.add(id, product);
    let tierList = List.empty<ProductTypes.BulkPricingTier>();
    for ((minKg, price) in tiers.values()) {
      let tierId = state.counters.nextTierId;
      state.counters.nextTierId += 1;
      tierList.add({ id = tierId; productId = id; minKg; pricePerKg = price });
    };
    state.bulkTiers.add(id, tierList);
  };

  public func seedSampleProducts(state : State) {
    if (state.init.seeded) { return };
    state.init.seeded := true;

    addSampleProduct(
      state,
      "Ultra-Strength Nylon Monofilament",
      "Premium PA6 Nylon monofilament engineered for maximum tensile performance. Ideal for industrial netting, fishing gear, and precision manufacturing applications. Consistent diameter with smooth surface finish ensures reliable operation.",
      { diameter = "0.30mm"; tensileStrength = "4.2 cN/dtex"; material = "PA6 Nylon"; color = "Clear"; surfaceFinish = "Smooth" },
      850.0,
      500.0,
      [(1.0, 850.0), (11.0, 807.5), (51.0, 748.0)],
    );

    addSampleProduct(
      state,
      "Industrial HDPE Monofilament",
      "Heavy-duty High-Density Polyethylene monofilament for demanding industrial applications. Superior chemical resistance and moisture barrier properties. Perfect for agriculture, construction, and geotextile applications.",
      { diameter = "0.50mm"; tensileStrength = "3.8 cN/dtex"; material = "HDPE"; color = "Natural White"; surfaceFinish = "Matte" },
      720.0,
      300.0,
      [(1.0, 720.0), (11.0, 684.0), (51.0, 633.6)],
    );

    addSampleProduct(
      state,
      "Fine Fishing Monofilament Line",
      "Ultra-fine PA6.6 Nylon monofilament with exceptional tensile strength and clarity. Engineered for fishing line, surgical sutures, and precision textile applications. Low memory and high knot strength.",
      { diameter = "0.18mm"; tensileStrength = "5.1 cN/dtex"; material = "PA6.6 Nylon"; color = "Transparent"; surfaceFinish = "High-Gloss" },
      1200.0,
      200.0,
      [(1.0, 1200.0), (11.0, 1140.0), (51.0, 1056.0)],
    );

    addSampleProduct(
      state,
      "Agricultural Net Monofilament",
      "UV-stabilized Polypropylene monofilament specifically formulated for outdoor agricultural applications. Excellent resistance to UV degradation, moisture, and agricultural chemicals. Long service life in harsh environments.",
      { diameter = "0.40mm"; tensileStrength = "3.5 cN/dtex"; material = "PP Polypropylene"; color = "Black/UV Stabilized"; surfaceFinish = "Semi-Matte" },
      650.0,
      800.0,
      [(1.0, 650.0), (11.0, 617.5), (51.0, 572.0)],
    );
  };

  public func getProducts(state : State) : [ProductTypes.ProductWithTiers] {
    seedSampleProducts(state);
    let result = List.empty<ProductTypes.ProductWithTiers>();
    for ((_, p) in state.products.entries()) {
      if (p.isActive) {
        result.add({ product = toPublic(p); tiers = getTiersForProduct(state, p.id) });
      };
    };
    result.toArray();
  };

  public func getProduct(state : State, id : ProductTypes.ProductId) : ?ProductTypes.ProductWithTiers {
    seedSampleProducts(state);
    switch (state.products.get(id)) {
      case (?p) {
        if (p.isActive) {
          ?{ product = toPublic(p); tiers = getTiersForProduct(state, id) };
        } else { null };
      };
      case null { null };
    };
  };

  public func createProduct(state : State, input : ProductTypes.ProductInput) : CommonTypes.Result<Nat, Text> {
    if (input.name.size() == 0) { return #err("Product name is required") };
    if (input.pricePerKg <= 0.0) { return #err("Price must be positive") };
    if (input.stockKg < 0.0) { return #err("Stock cannot be negative") };
    let id = state.counters.nextProductId;
    state.counters.nextProductId += 1;
    let product : ProductTypes.ProductInternal = {
      id;
      var name = input.name;
      var description = input.description;
      var specs = input.specs;
      var pricePerKg = input.pricePerKg;
      var stockKg = input.stockKg;
      var imageBlobs = input.imageBlobs;
      var isActive = input.isActive;
      createdAt = Time.now();
    };
    state.products.add(id, product);
    state.bulkTiers.add(id, List.empty<ProductTypes.BulkPricingTier>());
    #ok(id);
  };

  public func updateProduct(state : State, id : ProductTypes.ProductId, input : ProductTypes.ProductInput) : CommonTypes.Result<(), Text> {
    switch (state.products.get(id)) {
      case (?p) {
        p.name := input.name;
        p.description := input.description;
        p.specs := input.specs;
        p.pricePerKg := input.pricePerKg;
        p.stockKg := input.stockKg;
        p.imageBlobs := input.imageBlobs;
        p.isActive := input.isActive;
        #ok(());
      };
      case null { #err("Product not found") };
    };
  };

  public func deleteProduct(state : State, id : ProductTypes.ProductId) : CommonTypes.Result<(), Text> {
    switch (state.products.get(id)) {
      case (?p) {
        p.isActive := false;
        #ok(());
      };
      case null { #err("Product not found") };
    };
  };

  public func setBulkPricingTiers(state : State, productId : ProductTypes.ProductId, tiers : [ProductTypes.TierInput]) : CommonTypes.Result<(), Text> {
    switch (state.products.get(productId)) {
      case null { return #err("Product not found") };
      case (?_) {};
    };
    // Validate ascending minKg
    var lastMin : Float = -1.0;
    for (t in tiers.values()) {
      if (t.minKg <= lastMin) {
        return #err("Tier minKg values must be strictly ascending");
      };
      lastMin := t.minKg;
    };
    let tierList = List.empty<ProductTypes.BulkPricingTier>();
    for (t in tiers.values()) {
      let tierId = state.counters.nextTierId;
      state.counters.nextTierId += 1;
      tierList.add({ id = tierId; productId; minKg = t.minKg; pricePerKg = t.pricePerKg });
    };
    state.bulkTiers.add(productId, tierList);
    #ok(());
  };

  // Returns effective price per kg for a given quantity (uses highest applicable tier)
  public func getEffectivePrice(state : State, productId : ProductTypes.ProductId, quantityKg : Float) : ?Float {
    switch (state.products.get(productId)) {
      case null { null };
      case (?p) {
        let tiers = getTiersForProduct(state, productId);
        var effectivePrice = p.pricePerKg;
        for (tier in tiers.values()) {
          if (quantityKg >= tier.minKg) {
            effectivePrice := tier.pricePerKg;
          };
        };
        ?effectivePrice;
      };
    };
  };

  // Deduct stock; returns error if insufficient
  public func deductStock(state : State, productId : ProductTypes.ProductId, kg : Float) : CommonTypes.Result<(), Text> {
    switch (state.products.get(productId)) {
      case null { #err("Product not found") };
      case (?p) {
        if (p.stockKg < kg) {
          #err("Insufficient stock. Available: " # debug_show(p.stockKg) # " kg");
        } else {
          p.stockKg -= kg;
          #ok(());
        };
      };
    };
  };

  public func getLowStockProducts(state : State) : [{ id : Nat; name : Text; stockKg : Float; pricePerKg : Float }] {
    let result = List.empty<{ id : Nat; name : Text; stockKg : Float; pricePerKg : Float }>();
    for ((_, p) in state.products.entries()) {
      if (p.isActive and p.stockKg < 50.0) {
        result.add({ id = p.id; name = p.name; stockKg = p.stockKg; pricePerKg = p.pricePerKg });
      };
    };
    result.toArray();
  };

  public func getProductCount(state : State) : Nat {
    var count = 0;
    for ((_, p) in state.products.entries()) {
      if (p.isActive) { count += 1 };
    };
    count;
  };
};
