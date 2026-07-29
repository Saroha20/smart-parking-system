const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

const routes = require("./routes");
const authRoutes = require("./modules/auth/auth.routes");
const parkingSlotRoutes = require("./modules/parkingSlot/parkingSlot.routes");
const vehicleRoutes = require("./modules/vehicle/vehicle.routes");
const pricingRoutes = require("./modules/pricing/pricing.routes");
const parkingSessionRoutes = require("./modules/parkingSession/parkingSession.routes");
const dashboardRoutes = require("./modules/dashboard/dashboard.routes");
const uploadRoutes = require("./modules/upload/upload.routes");
const aiRoutes = require("./modules/ai/ai.routes");

const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server Running",
  });
});

app.use("/api", routes);
app.use("/api/auth", authRoutes);




app.use("/api/slots", parkingSlotRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/pricing", pricingRoutes);
app.use("/api/session", parkingSessionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.use("/api/upload", uploadRoutes);
app.use("/api/ai", aiRoutes);

app.use(errorHandler);
module.exports = app;