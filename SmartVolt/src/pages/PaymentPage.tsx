import { useState } from "react";
import { MainLayout, PaymentDetails, CompletePayment, SimpleButton, ConfirmationModal, WarningModal } from "../components";

export default function ServiceChargingHistoryPage() {
  const [cardNumber, setCardNumber] = useState<string | null>(null);
  const [expirationDate, setExpirationDate] = useState<string | null>(null);
  const [cvc, setCvc] = useState<string | null>(null);

  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

    
  const handleConfirmPayment = () => {
    console.log("Card Number:", cardNumber);
    console.log("Expiration Date:", expirationDate);
    console.log("CVC:", cvc);
    if (cardNumber === null || expirationDate === null || cvc === null) {
      setIsWarningModalOpen(true);
      return;
    }
    setIsConfirmationModalOpen(true);
  };

  const handleCloseWarningModal = () => setIsWarningModalOpen(false);
  const handleCloseConfirmationModal = () => setIsConfirmationModalOpen(false);

  const handleFinalConfirmation = () => {
    const userData = {
      cardNumber,
      expirationDate,
      cvc,
    };
    console.log("Payment confirmed with data:", userData);
    // Here you can add the logic to process the payment
    setIsConfirmationModalOpen(false);
  };

  return (
    <>

    <MainLayout>
      <div className="grid grid-cols-12 gap-8 mx-16 min-h-screen">
        {/* Left Section - 6/12 width */}
        <div className="col-span-6 mt-6">
          <PaymentDetails
            title="Details"
            stationName="Central Plaza Charging Station"
            date="April 10, 2024, 10:00 AM"
            power={50}
            duration={30}
            pricePerkWh={0.25}
          />
        </div>

        {/* Vertical Divider */}
        <div className="col-span-1 flex justify-center">
          <div className="border-l border-gray-300 rounded-full h-full"></div>
        </div>

        {/* Right Section - 5/12 width */}
        <div className="col-span-5 flex items-start mt-6">
          {/* CompletePayment component goes here */}
          <CompletePayment
            cardNumber="5456 6789 2345 5634"
            expirationDate="09/25"
            cvc="675"
          />
     
        </div>
      <SimpleButton text="Confirm Payment" onClick={handleConfirmPayment} />
      </div>
    </MainLayout>

    {/* Render warning modal */}
    {isWarningModalOpen && (
      <WarningModal
        isOpen={isWarningModalOpen}
        message="Please fill in all payment details before confirming."
        onClose={handleCloseWarningModal}
      />
    )}

    {/* Render confirmation modal */}
    {isConfirmationModalOpen && cardNumber !== null && expirationDate !== null && cvc !== null && (
    <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        message={`Confirm payment with card ending in ${cardNumber.slice(-4)}?`}
        onConfirm={handleFinalConfirmation}
        onCancel={handleCloseConfirmationModal}
    />
    )}
    </>

  );
}
