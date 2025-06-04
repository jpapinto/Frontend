import React from "react";

interface CompletePaymentProps {
  cardNumber: string;
  expirationDate: string;
  cvc: string;
  setCardNumber: (value: string) => void;
  setExpirationDate: (value: string) => void;
  setCvc: (value: string) => void;
}

function formatCardNumber(input: string) {
  const clean = input.replace(/\D/g, "").slice(0, 16); // Limit to 16 digits
  return clean.replace(/(.{4})/g, "$1 ").trim();       // Add spaces every 4 digits
}


function formatExpirationDate(input: string) {
  const clean = input.replace(/\D/g, "").slice(0, 4); // Limit to 4 digits
  if (clean.length < 3) return clean;
  return `${clean.slice(0, 2)}/${clean.slice(2)}`;
}

function formatCVC(input: string) {
  return input.replace(/\D/g, "").slice(0, 3); // Limit to 3 digits
}


const CompletePayment: React.FC<CompletePaymentProps> = ({
  cardNumber,
  expirationDate,
  cvc,
  setCardNumber,
  setExpirationDate,
  setCvc,
}) => {

  return (
    <div className="bg-white p-6 max-w-xl mx-auto">
      <h2 className="text-4xl font-bold text-center">Payment</h2>

      <div className="mt-6">
        <label className="block text-xl font-bold text-gray-700 mb-1">
          Card Number
        </label>
        <input
          type="text"
          value={cardNumber}
          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
          placeholder="---- ---- ---- ----"
          className="w-full p-2 border border-gray-300 rounded-xl"
          data-testid="card-number-input"
        />
      </div>

      <div className="flex gap-4 mt-6">
        <div className="flex-1">
          <label className="block text-xl font-bold text-gray-700 mb-1">
            Expiration Date
          </label>
          <input
            type="text"
            value={expirationDate}
            onChange={(e) => setExpirationDate(formatExpirationDate(e.target.value))}
            placeholder="MM/YY"
            className="w-full p-2 border border-gray-300 rounded-xl"
            data-testid="expiration-date-input"
          />
        </div>
        <div className="flex-1">
          <label className="block text-xl font-bold text-gray-700 mb-1">
            CVC
          </label>
          <input
            type="text"
            value={cvc}
            onChange={(e) => setCvc(formatCVC(e.target.value))}
            placeholder="CVC"
            className="w-full p-2 border border-gray-300 rounded-xl"
            data-testid="cvc-input"
          />
        </div>
      </div>
    </div>
  );
};

export default CompletePayment;
