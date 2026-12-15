// Module ID: 7850
// Function ID: 7851
// Name: NativeRPCServer
// Dependencies: [7851, 7852, 2]

// Module 7850 (NativeRPCServer)
import _mod7851 from "module_7851" /* 7851 */;
import RPCServerDefault from "RPCServer" /* 7852 */;
import size from "module_2" /* 2 */;

const tmp2 = new RPCServerDefault(() => Promise.resolve(_mod7851));
const result = size.fileFinishedImporting("modules/rpc/native/NativeRPCServer.tsx");

export default tmp2;
