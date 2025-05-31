export { getChargingStations, postChargingStation, updateChargingStationStatus, createBooking, finalizeBookingPayment, cancelBooking, getChargingSlotsByStationId, getChargingStationsByChargingSpeed } from "./api-consumer";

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
} from "./dto/dto";

export { logInAPI, logOutAPI } from "./api-consumer";
