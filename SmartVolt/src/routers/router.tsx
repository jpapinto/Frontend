import { Route, Routes } from "react-router-dom";
import { LandingPage, ServicePaymentPage, ServiceBookingPage, ServiceChargingHistoryPage, ServiceStationsMapPage } from "../pages";

export default function AppRoutes() {
  return (
    <Routes>
      {/* <Route path="/" element={<LandingPage />} /> */}
      <Route path="/" element={<ServicePaymentPage />} />

      {/* Service Routes Group */}
      <Route path="/service">
        <Route path="history" element={<ServiceChargingHistoryPage />} />
      </Route>

    </Routes>
  );
}
