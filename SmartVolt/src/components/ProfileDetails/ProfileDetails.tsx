import React from "react";
import { FiUser } from "react-icons/fi";

interface ProfileDetailsProps {
  name: string;
  email: string;
  totalEnergy: number;
  totalSpent: number;
}

const ProfileDetails: React.FC<ProfileDetailsProps> = ({ name, email, totalEnergy, totalSpent }) => {
  return (
    <div className="max-w-2xl w-full p-10 bg-white rounded-xl shadow-lg space-y-10">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <FiUser className="w-10 h-10" />
          <h1 className="text-3xl font-bold">Profile</h1>
        </div>
        <hr className="w-full border-t-4 border-gray-300 mt-3 rounded-full" />
      </div>

      {/* Account Info */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Account Information</h2>
        <div className="mb-4">
          <p className="text-xl font-semibold text-gray-700">Name</p>
          <p className="text-lg">{name}</p>
        </div>
        <hr className="border-gray-200 my-4" />
        <div>
          <p className="text-xl font-semibold text-gray-700">Email</p>
          <p className="text-lg">{email}</p>
        </div>
      </div>

      {/* Personal Info */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Personal Information</h2>
        <div className="mb-4">
          <p className="text-xl font-semibold text-gray-700">Total Energy Consumption</p>
          <p className="text-lg">{totalEnergy} kWh</p>
        </div>
        <hr className="border-gray-200 my-4" />
        <div>
          <p className="text-xl font-semibold text-gray-700">Total Money Spent</p>
          <p className="text-lg">{totalSpent}€</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;
