
import { MainLayout, BarChart, ProfileDetails } from "../components";


export default function ServiceStatisticsPage() {
  const energyData = [40, 70, 20, 60, 65, 45, 80, 35, 60, 75, 30, 45];
  const spendingData = [50, 95, 20, 70, 70, 50, 90, 35, 65, 85, 30, 50];
  const maxEnergy = Math.max(...energyData);
  const maxSpending = Math.max(...spendingData);

  const name = "John Doe"
  const email = "john.doe@example.com"
  const totalEnergy = 10000
  const totalSpent = 23456

  return (
    <>
      <MainLayout>
        <div className="grid grid-cols-12 gap-8 mx-16 min-h-screen mt-6">
          {/* Left Section - 6/12 width */}
          <div className="col-span-7 mt-6 flex flex-col items-center">
            <BarChart
                title="Energy Consumption (kWh)"
                description="Track your energy usage month by month"
                data={energyData}
                maxValue={maxEnergy}
                unit="kWh"
            />

            <BarChart
                title="Spending (€)"
                description="Track your spending usage month by month"
                data={spendingData}
                maxValue={maxSpending}
                unit="€"
            />
          </div>

          {/* Right Section - 5/12 width */}
          <div className="col-span-5 flex flex-col items-center">
            
            <ProfileDetails
                name={name}
                email={email}
                totalEnergy={totalEnergy}
                totalSpent={totalSpent}
                />
          </div>
        </div>
      </MainLayout>

    </>
  );
}
