import ThemeTypes "../types/theme";

module {
  public type State = {
    var published : ?ThemeTypes.ThemeSettings;
    var draft     : ?ThemeTypes.ThemeSettings;
  };

  public func initState() : State {
    { var published = null; var draft = null };
  };

  public func getThemeSettings(state : State) : ThemeTypes.ThemeSettings {
    let defaults : ThemeTypes.ThemeSettings = {
      bgType         = "solid";
      bgValue        = "#0F0F15";
      overlayOpacity = 0.4;
      headingFont    = "Inter";
      bodyFont       = "Open Sans";
      headingSize    = 32;
      bodySize       = 16;
      accentColor    = "#4A90E2";
      cardStyle      = "solid";
      isDraft        = false;
    };
    switch (state.published) {
      case (?settings) settings;
      case null        defaults;
    };
  };

  public func saveDraftTheme(state : State, settings : ThemeTypes.ThemeSettings) : Bool {
    state.draft := ?{ settings with isDraft = true };
    true;
  };

  public func publishTheme(state : State) : Bool {
    switch (state.draft) {
      case (?draft) {
        state.published := ?{ draft with isDraft = false };
        state.draft     := null;
        true;
      };
      case null false;
    };
  };
};
