import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MainLayout, PaymentDetails, CompletePayment, SimpleButton, ConfirmationModal, WarningModal } from "../components";
import { finalizeBookingPayment, cancelBooking } from "../api";
import { useAuth } from "../contexts/AuthContext";

function isValidExpirationDate(value: string): boolean {
  const match = value.match(/^(0[1-9]|1[0-2])\/\d{2}$/);
  if (!match) return false;

  const [month, year] = value.split("/").map(Number);
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100; // YY format
  const currentMonth = currentDate.getMonth() + 1;

  return year > currentYear || (year === currentYear && month >= currentMonth);
}


export default function ServicePaymentPage() {
  const { axiosInstance } = useAuth();
  const DURATION = 30; // Duration in minutes
  const location = useLocation();
  const { stationName, startTime, chargingPower, pricePerKWh, bookingId } = location.state ?? {};

  const date = startTime ? new Date(startTime) : null;
  const formattedDate = date
    ? date.toLocaleString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    : "N/A";

  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState<string>("");
  const [expirationDate, setExpirationDate] = useState<string>("");
  const [cvc, setCvc] = useState<string>("");

  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [warningMessage, setWarningMessage] = useState("Please fill in all payment details before confirming.");
  const [isCancelConfirmationOpen, setIsCancelConfirmationOpen] = useState(false);

  const handleConfirmPayment = () => {
    const cleanCardNumber = cardNumber.replace(/\s/g, "");
    const cardValid = /^\d{16}$/.test(cleanCardNumber);
    const expValid = isValidExpirationDate(expirationDate);
    const cvcValid = /^\d{3}$/.test(cvc);

    if (!cardNumber || !expirationDate || !cvc) {
      setWarningMessage("Please fill in all payment details before confirming.");
      setIsWarningModalOpen(true);
      return;
    }

    if (!cardValid) {
      setWarningMessage("Card Number must have exactly 16 digits.");
      setIsWarningModalOpen(true);
      return;
    }

    if (!expValid) {
      setWarningMessage("Expiration Date must be valid and in MM/YY format.");
      setIsWarningModalOpen(true);
      return;
    }

    if (!cvcValid) {
      setWarningMessage("CVC must be exactly 3 digits.");
      setIsWarningModalOpen(true);
      return;
    }

    setIsConfirmationModalOpen(true);
  };

  const handleConfirmCancelPayment = () => {
    setIsCancelConfirmationOpen(true);
  };

  const handleCloseWarningModal = () => setIsWarningModalOpen(false);
  const handleCloseConfirmationModal = () => setIsConfirmationModalOpen(false);

  const handleFinalConfirmation = () => {
    setIsConfirmationModalOpen(false);

    // Call the API to process the payment
    finalizeBookingPayment(axiosInstance, bookingId)
      .then((response) => {
        console.log("Payment finalized successfully:", response);
      })
      .catch((error) => {
        console.error("Error finalizing payment:", error);
        setWarningMessage("An error occurred while finalizing the payment. Please try again.");
        setIsWarningModalOpen(true);
      });

    navigate("/service/unlock");
  };

  const handleFinalCancelation = () => {
    setCardNumber("");
    setExpirationDate("");
    setCvc("");
    setIsCancelConfirmationOpen(false);

    // Call the API to cancel the booking
    cancelBooking(axiosInstance, bookingId)
      .then((response) => {
        console.log("Booking canceled successfully:", response);
        navigate("/service/stations-map");
      })
      .catch((error) => {
        console.error("Error canceling booking:", error);
        setWarningMessage("An error occurred while canceling the booking. Please try again.");
        setIsWarningModalOpen(true);
      });
  }

  return (
    <>

    <MainLayout>
      <div className="grid grid-cols-12 gap-8 mx-16 min-h-screen">
        {/* Left Section - 6/12 width */}
        <div className="col-span-6 mt-6">
          <PaymentDetails
            title="Details"
            stationName={stationName}
            date={formattedDate}
            power={chargingPower}
            duration={DURATION}
            pricePerkWh={pricePerKWh}
          />
        </div>

        {/* Vertical Divider */}
        <div className="col-span-1 flex justify-center">
          <div className="border-l border-gray-300 rounded-full h-full"></div>
        </div>

        {/* Right Section - 5/12 width */}
        <div className="col-span-5 flex flex-col items-center mt-6 space-y-6">
          {/* CompletePayment component goes here */}
          <CompletePayment
            cardNumber={cardNumber}
            expirationDate={expirationDate}
            cvc={cvc}
            setCardNumber={setCardNumber}
            setExpirationDate={setExpirationDate}
            setCvc={setCvc}
          />

          <div className="bg-blue-primary border-blue-primary text-white hover:bg-blue-primary-hover hover:border-blue-primary-hover w-64 h-12 rounded-xl flex flex-col items-center justify-center border-4 text-center text-2xl cursor-pointer transition-colors duration-200" onClick={handleConfirmPayment} data-testid="confirm-payment-button">
            <div>Confirm Payment</div>
          </div>
          <SimpleButton 
            text="Cancel Payment" 
            onClick={handleConfirmCancelPayment} 
            className="bg-red-300 border-red-300 text-white hover:bg-red-400 hover:border-red-400"
          />
        </div>
      </div>
    </MainLayout>

    {/* Render warning modal */}
    {isWarningModalOpen && (
      <WarningModal
        isOpen={isWarningModalOpen}
        message={warningMessage}
        onClose={handleCloseWarningModal}
      />
    )}

    {/* Render confirmation modal */}
    {isConfirmationModalOpen && cardNumber !== null && expirationDate !== null && cvc !== null && (
    <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        message={`Confirm payment?`}
        onConfirm={handleFinalConfirmation}
        onCancel={handleCloseConfirmationModal}
    />
    )}

    {/* Render cancel confirmation modal */}
    {isCancelConfirmationOpen && (
      <ConfirmationModal
        isOpen={isCancelConfirmationOpen}
        message={`Are you sure you want to cancel the payment?`}
        onConfirm={handleFinalCancelation}
        onCancel={() => setIsCancelConfirmationOpen(false)}
      />
    )}
    </>

  );
}
