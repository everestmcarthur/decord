// Module ID: 17474
// Function ID: 17475
// Name: openRoleSubscriptionsPurchasePage
// Dependencies: [1071, 5161, 1099, 2]
// Exports: default

// Module 17474 (openRoleSubscriptionsPurchasePage)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import ChannelConstants from "ChannelConstants" /* 5161 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/manage_subscriptions/openRoleSubscriptionsPurchasePage.tsx");

export default function openRoleSubscriptionsPurchasePage(arg0) {
  if (null != arg0) {
    const obj = router_utils;
    obj.transitionTo(Routes.CHANNEL(arg0, StaticChannelRoute.ROLE_SUBSCRIPTIONS));
  }
};
