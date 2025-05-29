import { Route, Routes } from "react-router-dom";
import { LandingPage, LoginPage, RegisterPage, ServicePaymentPage, ServiceBookingPage, ServiceStatisticsPage, ServiceChargingHistoryPage, ServiceStationsMapPage, ServiceUnlockChargerPage, ServiceChargingSessionPage, OperatorPage } from "../pages";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/map" element={<ServiceStationsMapPage />} />
      <Route path="/booking" element={<ServiceBookingPage />} />
      <Route path="/payment" element={<ServicePaymentPage />} />

      {/* Service Routes Group */}
      <Route path="/service">
        <Route path="stations-map" element={<ServiceStationsMapPage />} />
        <Route path="history" element={<ServiceChargingHistoryPage />} />
        <Route path="account" element={<ServiceStatisticsPage />} />
        <Route path="unlock" element={<ServiceUnlockChargerPage />} />
        <Route path="session" element={<ServiceChargingSessionPage />} />
      </Route>

      {/* Operator Route */}
      <Route path="/operator" element={<OperatorPage />} />

    </Routes>
  );
}
