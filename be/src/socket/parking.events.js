const { getIO } = require("./socket");

const emitVehicleEntry = (session) => {
  getIO().emit("vehicle:entry", session);
};

const emitVehicleExit = (session) => {
  getIO().emit("vehicle:exit", session);
};

const emitSlotUpdated = (slot) => {
  getIO().emit("slot:updated", slot);
};

module.exports = {
  emitVehicleEntry,
  emitVehicleExit,
  emitSlotUpdated,
};