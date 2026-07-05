import AccessControl "mo:caffeineai-authorization/access-control";
import ThemeLib "../lib/theme";
import ThemeTypes "../types/theme";

mixin (
  accessControlState : AccessControl.AccessControlState,
  themeState         : ThemeLib.State,
) {
  /// Returns the published theme; falls back to a default if none published yet.
  public query func getThemeSettings() : async ThemeTypes.ThemeSettings {
    ThemeLib.getThemeSettings(themeState);
  };

  /// Admin-only: persist a draft theme (not yet live).
  public shared ({ caller }) func saveDraftTheme(settings : ThemeTypes.ThemeSettings) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return false;
    };
    ThemeLib.saveDraftTheme(themeState, settings);
  };

  /// Admin-only: promote the current draft to the live published theme.
  public shared ({ caller }) func publishTheme() : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      return false;
    };
    ThemeLib.publishTheme(themeState);
  };
};
