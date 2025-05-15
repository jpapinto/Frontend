import React, { useState } from "react";

interface CompletePaymentProps {
  cardNumber: string;
  expirationDate: string;
  cvc: string;
}

const CompletePayment: React.FC<CompletePaymentProps> = ({
  cardNumber,
  expirationDate,
  cvc,
}) => {
  const [card, setCard] = useState(cardNumber);
  const [expDate, setExpDate] = useState(expirationDate);
  const [cvcCode, setCvcCode] = useState(cvc);

  return (
    <div className="bg-white p-6 max-w-xl mx-auto">
      <h2 className="text-4xl font-bold text-center">Payment</h2>

      <div className="mt-6">
        <label className="block text-xl font-bold text-gray-700 mb-1">
          Card Number
        </label>
        <input
          type="text"
          value={card}
          onChange={(e) => setCard(e.target.value)}
          placeholder="5456 6789 2345 5634"
          className="w-full p-2 border border-gray-300 rounded-xl"
        />
      </div>

      <div className="flex gap-4 mt-6">
        <div className="flex-1">
          <label className="block text-xl font-bold text-gray-700 mb-1">
            Expiration Date
          </label>
          <input
            type="text"
            value={expDate}
            onChange={(e) => setExpDate(e.target.value)}
            placeholder="MM/YY"
            className="w-full p-2 border border-gray-300 rounded-xl"
          />
        </div>
        <div className="flex-1">
          <label className="block text-xl font-bold text-gray-700 mb-1">
            CVC
          </label>
          <input
            type="text"
            value={cvcCode}
            onChange={(e) => setCvcCode(e.target.value)}
            placeholder="CVC"
            className="w-full p-2 border border-gray-300 rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default CompletePayment;
