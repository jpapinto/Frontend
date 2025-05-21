import { Route, Routes } from "react-router-dom";
import { LandingPage, ServicePaymentPage, ServiceBookingPage, ServiceStatisticsPage, ServiceChargingHistoryPage, ServiceStationsMapPage, ServiceUnlockChargerPage, ServiceChargingSessionPage, OperatorPage } from "../pages";

export default function AppRoutes() {
  return (
    <Routes>
      {/* <Route path="/" element={<LandingPage />} /> */}
      <Route path="/" element={<ServiceStationsMapPage />} />

      {/* Service Routes Group */}
      <Route path="/service">
        <Route path="stations-map" element={<ServiceStationsMapPage />} />
        <Route path="history" element={<ServiceChargingHistoryPage />} />
        <Route path="statistics" element={<ServiceStatisticsPage />} />
        <Route path="unlock" element={<ServiceUnlockChargerPage />} />
      </Route>

      {/* Operator Route */}
      <Route path="/operator" element={<OperatorPage />} />

    </Routes>
  );
}
