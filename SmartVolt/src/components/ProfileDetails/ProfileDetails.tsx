import React from "react";
import { FiUser } from "react-icons/fi";

interface ProfileDetailsProps {
  name: string;
  email: string;
  totalEnergy: number;
  totalSpent: number;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({
  name,
  email,
  totalEnergy,
  totalSpent,
}) => {
  return (
    <div className="max-w-4xl w-full p-14 bg-white rounded-2xl space-y-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-4">
          <FiUser className="w-12 h-12 text-gray-800" />
          <h1 className="text-4xl font-bold">Profile</h1>
        </div>
        <hr className="w-full border-t-4 border-gray-300 mt-4 rounded-full" />
      </div>

      {/* Account Info */}
      <div>
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Account Information
        </h2>
        <div className="mb-6">
          <p className="text-2xl font-semibold text-gray-700">Name</p>
          <p className="text-xl" data-testid="evdriver-name">
            {name}
          </p>
        </div>
        <hr className="border-gray-300 my-6" />
        <div>
          <p className="text-2xl font-semibold text-gray-700">Email</p>
          <p className="text-xl" data-testid="evdriver-email">
            {email}
          </p>
        </div>
      </div>

      {/* Personal Info */}
      <div>
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Personal Information
        </h2>
        <div className="mb-6">
          <p className="text-2xl font-semibold text-gray-700">
            Total Energy Consumption
          </p>
          <p className="text-xl" data-testid="evdriver-total-energy">
            {totalEnergy} kWh
          </p>
        </div>
        <hr className="border-gray-300 my-6" />
        <div>
          <p className="text-2xl font-semibold text-gray-700">
            Total Money Spent
          </p>
          <p className="text-xl" data-testid="evdriver-total-spent">
            {totalSpent}€
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;
