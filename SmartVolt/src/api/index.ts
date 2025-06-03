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
  ChargingStationSlotRequest,
  ChargingSlot,
  OperatorSessionsResponse,
  OperatorEnergyResponse,
} from "./dto/dto";

export { logInAPI, logOutAPI } from "./api-consumer";
