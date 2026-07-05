module {
  // Site-wide theme configuration
  public type ThemeSettings = {
    bgType        : Text;   // "solid" | "gradient" | "image"
    bgValue       : Text;   // color hex, gradient string, or image URL
    overlayOpacity : Float; // 0.0 – 1.0
    headingFont   : Text;
    bodyFont      : Text;
    headingSize   : Nat;    // px
    bodySize      : Nat;    // px
    accentColor   : Text;   // hex
    cardStyle     : Text;   // "solid" | "glass"
    isDraft       : Bool;
  };
};
