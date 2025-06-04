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
  getUserSpending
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
  SpendingResponse
} from "./dto/dto";

export { logInAPI } from "./api-consumer";
