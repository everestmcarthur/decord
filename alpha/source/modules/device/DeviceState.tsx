// Module ID: 5589
// Function ID: 5590
// Name: DeviceState
// Dependencies: [5590, 2, 5591]
// Exports: logDeviceState

// Module 5589 (DeviceState)
import device_DeviceState from "device/DeviceState" /* 5590 */;
import constants_DeviceState from "constants/DeviceState" /* 5591 */;
import size from "module_2" /* 2 */;

let logger;

const result = size.fileFinishedImporting("modules/device/DeviceState.tsx");

export const DeviceState = constants_DeviceState.DeviceState;
export const ThermalState = constants_DeviceState.ThermalState;
export const getDeviceState = device_DeviceState.getDeviceState;
export function logDeviceState(thermalState) {
  if (null !== thermalState) {
    const logger2 = device_DeviceState.logger;
    logger2.info("Device State Information:");
    const logger3 = device_DeviceState.logger;
    const _HermesInternal = HermesInternal;
    logger3.info("- Thermal State: " + thermalState.thermalState);
    const logger4 = device_DeviceState.logger;
    const _HermesInternal2 = HermesInternal;
    logger4.info("- Battery Level: " + 100 * thermalState.batteryLevel + "%");
    const logger5 = device_DeviceState.logger;
    let str6 = "Disabled";
    const info = logger5.info;
    if (thermalState.isLowPowerMode) {
      str6 = "Enabled";
    }
    info(`- Low Power Mode: ${str6}`);
  } else {
    logger = device_DeviceState.logger;
    logger.info("Device state not available");
  }
}
