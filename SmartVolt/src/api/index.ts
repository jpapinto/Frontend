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
  getSessions,
  getEnergy,
  getUserInfo,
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
  OperatorSessionsResponse,
  OperatorEnergyResponse,
  UserInfoResponse,
} from "./dto/dto";

export { logInAPI } from "./api-consumer";
