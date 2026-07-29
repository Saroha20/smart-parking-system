import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import Dashboard from "../pages/Dashboard/Dashboard";

import ParkingSlotList from "../pages/ParkingSlots/ParkingSlotList";
import AddParkingSlot from "../pages/ParkingSlots/ParkingSlotList";
import EditParkingSlot from "../pages/ParkingSlots/EditParkingSlot";
import VehicleList from "../pages/Vehicles/VehicleList";
import AddVehicle from "../pages/Vehicles/AddVehicle";
import EditVehicle from "../pages/Vehicles/EditVehicle";
import SessionList from "../pages/ParkingSessions/SessionList";
import VehicleEntry from "../pages/ParkingSessions/VehicleEntry";
import AIUpload from "../pages/AI/AIUpload";
import PricingList from "../pages/Pricing/PricingList";
import AddPricing from "../pages/Pricing/AddPricing";
import EditPricing from "../pages/Pricing/EditPricing";


import Layout from "../components/layout/Layout";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        {/* Default */}
        <Route index element={<Navigate to="/dashboard" replace />} />

        {/* Dashboard */}
        <Route path="dashboard" element={<Dashboard />} />

        {/* Parking Slots */}
        <Route path="parking-slots" element={<ParkingSlotList />} />
        <Route path="parking-slots/add" element={<AddParkingSlot />} />
        <Route
          path="parking-slots/edit/:id"
          element={<EditParkingSlot />}
        />
        <Route
  path="vehicles"
  element={<VehicleList />}
/>
<Route
  path="vehicles/add"
  element={<AddVehicle />}
/>

<Route
  path="vehicles/edit/:id"
  element={<EditVehicle />}
/>
<Route
  path="sessions"
  element={<SessionList />}
/>

<Route
  path="sessions/check-in"
  element={<VehicleEntry />}
/>
<Route
  path="ai"
  element={<AIUpload />}
/>
<Route
  path="pricing"
  element={<PricingList />}
/>

<Route
  path="pricing/add"
  element={<AddPricing />}
/>

<Route
  path="pricing/edit/:id"
  element={<EditPricing />}
/>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;