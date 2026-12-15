// Module ID: 15040
// Function ID: 15041
// Name: getApplicationFromMessage
// Dependencies: [2148, 15037, 7843, 2]
// Exports: getApplicationFromMessage

// Module 15040 (getApplicationFromMessage)
import SpotifyConstants from "SpotifyConstants" /* 7843 */;
import SpotifyApplicationRecord from "SpotifyApplicationRecord" /* 15037 */;
import ApplicationRecord from "ApplicationRecord" /* 2148 */;
import size from "module_2" /* 2 */;

const SpotifyApplication = SpotifyApplicationRecord.SpotifyApplication;
const isSpotifyParty = SpotifyConstants.isSpotifyParty;
const result = size.fileFinishedImporting("modules/activities/utils/getApplicationFromMessage.tsx");

export function getApplicationFromMessage(application) {
  let fromServer;
  if (null != application.application) {
    fromServer = ApplicationRecord.createFromServer(application.application);
  } else if (null != application.activity) {
    if (null != application.activity.party_id) {
      if (isSpotifyParty(application.activity.party_id)) {
        fromServer = SpotifyApplication;
      }
    }
  }
  return fromServer;
}
