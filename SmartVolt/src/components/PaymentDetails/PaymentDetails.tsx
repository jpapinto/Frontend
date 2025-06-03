import React from "react";

interface PaymentDetailsProps {
  title: string;
  stationName: string;
  date: string;
  power: number; // in kW
  duration: number; // in minutes
  pricePerkWh: number; // in currency units
}

const PaymentDetails: React.FC<PaymentDetailsProps> = ({
  title,
  stationName,
  date,
  power,
  duration,
  pricePerkWh,
}) => {
  const energyDelivered = power * (duration / 60); // kWh
  const totalCost = energyDelivered * pricePerkWh; // in currency units

  return (
    <div className="bg-white p-6 max-w-xl mx-auto">
      <h2 className="text-4xl font-bold text-center">{title}</h2>

      <div className="flex justify-center">
        <h3 className="w-3/4 text-2xl items-center text-center text-gray-600 mt-2 border-b pb-2">
            {stationName}
        </h3>
      </div>

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Date</span>
        <span className="text-lg text-gray-700 font-semibold" data-testid="payment-date">{date}</span>
      </div>

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Charging Power</span>
        <span className="text-lg text-gray-700 font-semibold" data-testid="payment-charging-power">{power} kW</span>
      </div>

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Duration</span>
        <span className="text-lg text-gray-700 font-semibold" data-testid="payment-duration">{duration} minutes</span>
      </div>

      <hr className="border-gray-300 mt-2 rounded-full" />

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Energy Delivered</span>
        <span className="text-lg text-gray-700 font-semibold" data-testid="payment-energy-delivered">{energyDelivered.toFixed(2)} kWh</span>
      </div>

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Price per kWh</span>
        <span className="text-lg text-gray-700 font-semibold" data-testid="payment-price-per-kwh">{pricePerkWh.toFixed(2)}€</span>
      </div>

      <hr className="border-gray-300 mt-2 mb-2 rounded-full" />

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Total Cost</span>
        <span className="text-lg text-gray-700 font-semibold" data-testid="payment-total-cost">{totalCost.toFixed(2)}€</span>
      </div>
    </div>
  );
};

export default PaymentDetails;
