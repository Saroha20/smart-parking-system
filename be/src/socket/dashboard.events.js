const { getIO } = require("./socket");

const emitDashboardUpdated = (dashboard) => {
  getIO().emit("dashboard:updated", dashboard);
};

module.exports = {
  emitDashboardUpdated,
};