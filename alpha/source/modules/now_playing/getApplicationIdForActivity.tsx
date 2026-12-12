// Module ID: 15718
// Function ID: 15719
// Name: getApplicationIdForActivity
// Dependencies: [14947, 15719, 15720, 2150, 10646, 8902, 15721, 2]
// Exports: default

// Module 15718 (getApplicationIdForActivity)
import Constants from "Constants" /* 2150 */;
import isStreamingDefault from "isStreaming" /* 8902 */;
import isListeningOnSpotifyDefault from "isListeningOnSpotify" /* 10646 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 14947 */;
import TwitchApplicationRecord from "TwitchApplicationRecord" /* 15719 */;
import XboxApplicationRecord from "XboxApplicationRecord" /* 15720 */;
import isOnXboxDefault from "isOnXbox" /* 15721 */;
import size from "module_2" /* 2 */;

const SpotifyApplication = SpotifyApplicationRecord.SpotifyApplication;
let closure_3 = TwitchApplicationRecord.TWITCH_APPLICATION_ID_PREFIX;
let closure_4 = XboxApplicationRecord.XBOX_APPLICATION_ID_PREFIX;
let closure_5 = Constants.XBOX_ACTIVITY_APPLICATION_ID;
const result = size.fileFinishedImporting("modules/now_playing/getApplicationIdForActivity.tsx");

export default function getApplicationIdForActivity(party) {
  let id;
  if (isListeningOnSpotifyDefault(party)) {
    if (null != party.party) {
      if (null != party.party.id) {
        id = SpotifyApplication.id;
      }
      return id;
    }
  }
  if (isStreamingDefault(party)) {
    if (null != party.url) {
      id = closure_3 + party.url;
    }
  }
  if (null != party.application_id) {
    if (party.application_id !== closure_5) {
      id = party.application_id;
    }
  }
  id = null;
  if (isOnXboxDefault(party)) {
    id = closure_4 + party.name;
  }
};
