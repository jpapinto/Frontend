import { MainLayout, EVStationDetails } from "../components";

export default function ServiceBookingPage() {

  return (
    <MainLayout>
        <div className="mt-12 ml-32">
            <EVStationDetails
                stationName="Central Plaza Charging Station"
                chargingSpeed="Fast"
                power="50 kW"
                address="123 Main St, Springfield, IL"
            />
        </div>
    </MainLayout>

  );
}
