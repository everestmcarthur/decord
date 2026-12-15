// Module ID: 5540
// Function ID: 5541
// Name: Video
// Dependencies: [5541, 2]

// Module 5540 (Video)
import DirectVideoDefault from "DirectVideo" /* 5541 */;
import size from "module_2" /* 2 */;

class Video {
  constructor(arg0) {
    return DirectVideoDefault(arg0, Video.onContainerResized);
  }
}
Video.onContainerResized = () => {

};
const result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/ui/Video.tsx");

export default Video;
