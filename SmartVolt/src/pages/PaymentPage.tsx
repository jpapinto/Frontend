import { MainLayout } from "../components";

import { FiUser } from "react-icons/fi";

export default function ServiceChargingHistoryPage() {

  return (
    <MainLayout>
      {/* Page Title */}
      <div className="flex flex-col items-center mt-8 mb-4">
        <div className="flex items-center gap-2">
          <FiUser className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Charging History</h1>
        </div>
        <hr className="w-1/2 border-t-4 border-gray-300 mt-2 rounded-full" />
      </div>
    </MainLayout>

  );
}
