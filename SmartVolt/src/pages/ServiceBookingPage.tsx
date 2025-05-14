import { MainLayout, EVStationDetails, ScrollableOptionGrid } from "../components";

export default function ServiceBookingPage() {
  return (
    <MainLayout>
      <div className="flex gap-20 mt-12 ml-32">
        {/* Left Column */}
        <div>
          <EVStationDetails
            stationName="Central Plaza Charging Station"
            chargingSpeed="Fast"
            power="50 kW"
            address="123 Main St, Springfield, IL"
          />

          <div className="mt-12">
            <ScrollableOptionGrid
              gridTitle="Select a Date"
              numberOfLinesToDisplay={3}
              buttons={[
                { firstLine: "Monday", secondLine: "May 12" },
                { firstLine: "Tuesday", secondLine: "May 13" },
                { firstLine: "Wednesday", secondLine: "May 14" },
                { firstLine: "Thursday", secondLine: "May 15" },
                { firstLine: "Friday", secondLine: "May 16" },
                { firstLine: "Saturday", secondLine: "May 17" },
                { firstLine: "Sunday", secondLine: "May 18" },
                { firstLine: "Monday", secondLine: "May 19" },
                { firstLine: "Tuesday", secondLine: "May 20" },
                { firstLine: "Wednesday", secondLine: "May 21" },
                { firstLine: "Thursday", secondLine: "May 22" },
                { firstLine: "Friday", secondLine: "May 23" },
                { firstLine: "Saturday", secondLine: "May 24" },
                { firstLine: "Sunday", secondLine: "May 25" },
              ]}
            />
          </div>
        </div>

        {/* Right Column */}
        <div>
          <ScrollableOptionGrid
            gridTitle="Available Time Slots"
            numberOfLinesToDisplay={4}
            buttons={[
              { firstLine: "9:00 AM", secondLine: true },
              { firstLine: "9:30 AM", secondLine: true },
              { firstLine: "10:00 AM", secondLine: false },
              { firstLine: "10:30 AM", secondLine: true },
              { firstLine: "11:00 AM", secondLine: false },
              { firstLine: "11:30 AM", secondLine: true },
              { firstLine: "12:00 PM", secondLine: true },
              { firstLine: "12:30 PM", secondLine: false },
              { firstLine: "1:00 PM", secondLine: true },
              { firstLine: "1:30 PM", secondLine: true },
              { firstLine: "2:00 PM", secondLine: false },
            ]}
          />
        </div>
      </div>
    </MainLayout>
  );
}
