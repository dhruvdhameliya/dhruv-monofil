
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ProductLib "lib/products";
import UserLib "lib/users";
import OrderLib "lib/orders";
import ReferralLib "lib/referrals";
import NotifLib "lib/notifications";
import InquiryLib "lib/inquiries";
import COALib "lib/coa";
import ReorderLib "lib/reorder";
import SampleLib "lib/samples";
import ChatLib "lib/chat";
import ProductsMixin "mixins/products-api";
import UsersMixin "mixins/users-api";
import OrdersMixin "mixins/orders-api";
import ReferralsMixin "mixins/referrals-api";
import NotifsMixin "mixins/notifications-api";
import InquiriesMixin "mixins/inquiries-api";
import AnalyticsMixin "mixins/analytics-api";
import COAMixin "mixins/coa-api";
import ReorderMixin "mixins/reorder-api";
import SamplesMixin "mixins/samples-api";
import TaxMixin "mixins/tax-api";
import ChatMixin "mixins/chat-api";
import ThemeLib "lib/theme";
import ChatMsgLib "lib/chatmessages";
import ThemeMixin "mixins/theme-api";
import ChatMsgMixin "mixins/chatmessages-api";




actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Object Storage ---
  include MixinObjectStorage();

  // --- Domain State ---
  let productState = ProductLib.initState();
  let userState = UserLib.initState();
  let orderState = OrderLib.initState();
  let referralState = ReferralLib.initState();
  let notifState = NotifLib.initState();
  let inquiryState = InquiryLib.initState();
  let coaState = COALib.initState();
  let reorderState = ReorderLib.initState();
  let sampleState = SampleLib.initState();
  let themeState = ThemeLib.initState();
  let chatMsgState = ChatMsgLib.initState();
  let chatState = ChatLib.initState();

  // --- API Mixins ---
  include ProductsMixin(accessControlState, productState);
  include UsersMixin(accessControlState, userState);
  include OrdersMixin(accessControlState, orderState, productState, notifState, referralState);
  include ReferralsMixin(accessControlState, referralState, userState);
  include NotifsMixin(accessControlState, notifState);
  include InquiriesMixin(accessControlState, inquiryState, userState, notifState);
  include AnalyticsMixin(accessControlState, orderState, productState, userState);
  include COAMixin(accessControlState, coaState);
  include ReorderMixin(accessControlState, reorderState);
  include SamplesMixin(accessControlState, sampleState);
  include TaxMixin(accessControlState, orderState);
  include ThemeMixin(accessControlState, themeState);
  include ChatMsgMixin(accessControlState, chatMsgState);
  include ChatMixin(accessControlState, chatState);
};
