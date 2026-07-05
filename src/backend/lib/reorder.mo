import Map "mo:core/Map";
import ReorderTypes "../types/reorder";
import Int "mo:core/Int";

module {
  public type State = {
    profiles : Map.Map<Principal, ReorderTypes.ReorderProfile>;
  };

  public func initState() : State {
    { profiles = Map.empty<Principal, ReorderTypes.ReorderProfile>() };
  };

  public func updateReorderProfile(
    state : State,
    userId : Principal,
    profile : ReorderTypes.ReorderProfile,
  ) : () {
    state.profiles.add(userId, profile);
  };

  public func getReorderReminder(
    state : State,
    userId : Principal,
    nowNs : Int,
  ) : ?ReorderTypes.ReorderReminder {
    switch (state.profiles.get(userId)) {
      case null { null };
      case (?profile) {
        switch (profile.predictedRunOutDate) {
          case null { null };
          case (?runOutDate) {
            let runOutInt : Int = runOutDate;
            let daysUntilRunOut : Int = (runOutInt - nowNs) / 86_400_000_000_000;
            if (daysUntilRunOut <= 3) {
              let productName : Text = switch (profile.lastOrderItems.size()) {
                case 0 { "your last order item" };
                case _ { profile.lastOrderItems[0].productId };
              };
              ?{
                productName;
                daysUntilRunOut;
                lastOrderItems = profile.lastOrderItems;
              };
            } else { null };
          };
        };
      };
    };
  };
};
