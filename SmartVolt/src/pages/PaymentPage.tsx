import { MainLayout, PaymentDetails } from "../components";

export default function ServiceChargingHistoryPage() {
  return (
    <MainLayout>
      <div className="grid grid-cols-12 gap-8 mx-16 min-h-screen">
        {/* Left Section - 6/12 width */}
        <div className="col-span-6 mt-6">
          <PaymentDetails
            title="Details"
            stationName="Central Plaza Charging Station"
            date="April 10, 2024, 10:00 AM"
            power={50}
            duration={30}
            pricePerkWh={0.25}
          />
        </div>

        {/* Vertical Divider */}
        <div className="col-span-1 flex justify-center">
          <div className="border-l border-gray-300 rounded-full h-full"></div>
        </div>

        {/* Right Section - 5/12 width */}
        <div className="col-span-5 flex items-start mt-6">
          {/* CompletePayment component goes here */}
          <span className="text-gray-500">CompletePayment component here</span>
        </div>
      </div>
    </MainLayout>
  );
}
