import { MainLayout, EVStationDetails, GridButton } from "../components";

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

        <div className="mt-12 ml-32">
            <GridButton firstLine="Tuesday" secondLine="May 18" />
        </div>

        <div className="mt-12 ml-32">
            <GridButton firstLine="10:00 AM" secondLine={true} />
        </div>

        <div className="mt-12 ml-32">
            <GridButton firstLine="11:00 AM" secondLine={false} />
        </div>
    </MainLayout>

  );
}
