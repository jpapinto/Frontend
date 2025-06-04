export {
  getChargingStations,
  postChargingStation,
  updateChargingStationStatus,
  createBooking,
  finalizeBookingPayment,
  cancelBooking,
  getChargingSlotsByStationId,
  getChargingStationsByChargingSpeed,
  addChargingStationSlot,
  getUserBookings,
  getUserConsumption,
  getUserSpending,
  getSessions,
  getEnergy,
} from "./api-consumer";

export type {
  Operator,
  ChargingStation,
  ChargingStationRequest,
  BookingRequest,
  BookingResponse,
  ChargingStationsResponse,
  AvailableSlot,
  ChargingSlotsResponse,
  LoginCredentials,
  LoginResponse,
  SignUpRequestProps,
  ChargingStationSlotRequest,
  ChargingSlot,
  ChargingHistoryResponse,
  ConsumptionResponse,
  SpendingResponse,
  OperatorSessionsResponse,
  OperatorEnergyResponse,
} from "./dto/dto";

export { logInAPI } from "./api-consumer";
