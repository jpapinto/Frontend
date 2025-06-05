import { useState, useEffect } from "react";
import { MainLayout, BarChart, ProfileDetails } from "../components";
import { getUserConsumption, getUserSpending, getUserInfo } from "../api";
import type {
  ConsumptionResponse,
  SpendingResponse,
  UserInfoResponse,
} from "../api";
import { useAuth } from "../contexts/AuthContext";

export default function ServiceStatisticsPage() {
  const { axiosInstance } = useAuth();
  const [consumptionData, setConsumptionData] = useState<number[]>([]);
  const [spendingData, setSpendingData] = useState<number[]>([]);
  const [userInfo, setUserInfo] = useState<UserInfoResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch user consumption data
  useEffect(() => {
    const fetchConsumptionData = async () => {
      try {
        const response: ConsumptionResponse = await getUserConsumption(
          axiosInstance
        );
        // Set the consumptionPerMonth array from the response to the state
        setConsumptionData(response.consumptionPerMonth);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch consumption data");
        console.error("Error fetching consumption data:", err);
        setLoading(false);
      }
    };

    const fetchUserInfo = async () => {
      try {
        const response: UserInfoResponse = await getUserInfo(axiosInstance);
        setUserInfo(response);
      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    };
    fetchConsumptionData();
    fetchUserInfo();
  }, [axiosInstance]);

  // Fetch user spending data
  useEffect(() => {
    const fetchSpendingData = async () => {
      try {
        const response: SpendingResponse = await getUserSpending(axiosInstance);
        // Set the spendingPerMonth array from the response to the state
        setSpendingData(response.spendingPerMonth);
      } catch (err) {
        setError("Failed to fetch spending data");
        console.error("Error fetching spending data:", err);
      }
    };
    fetchSpendingData();
  }, [axiosInstance]);

  const maxEnergy =
    consumptionData.length > 0 ? Math.max(...consumptionData) : 100; // Default or handle empty case
  const maxSpending = Math.max(...spendingData);

  return (
    <MainLayout>
      <div className="grid grid-cols-12 gap-8 mx-16 min-h-screen mt-6">
        {/* Left Section - 6/12 width */}
        <div className="col-span-7 mt-6 flex flex-col items-center">
          {loading ? (
            <p className="text-center text-gray-600">
              Loading energy consumption data...
            </p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : (
            <BarChart
              title="Energy Consumption (kWh)"
              description="Track your energy usage month by month"
              data={consumptionData}
              maxValue={maxEnergy}
              unit="kWh"
              data-testid="energy-consumption-chart"
            />
          )}

          {/* Spending chart remains hardcoded for now as per your focus */}
          <BarChart
            title="Spending (€)"
            description="Track your spending usage month by month"
            data={spendingData}
            maxValue={maxSpending}
            unit="€"
            data-testid="spending-chart"
          />
        </div>

        {/* Right Section - 5/12 width */}
        <div className="col-span-5 flex flex-col items-center">
          <ProfileDetails
            name={userInfo?.name || "User"}
            email={userInfo?.email || "email"}
            totalEnergy={userInfo?.totalEnergyConsumed || 0}
            totalSpent={userInfo?.totalMoneySpent || 0}
          />
        </div>
      </div>
    </MainLayout>
  );
}
