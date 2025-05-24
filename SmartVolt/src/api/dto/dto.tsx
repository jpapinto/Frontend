interface Operator {
  userId: number;
  name: string;
  email: string;
  password: string;
}

interface ChargingStation {
  stationId: number;
  name: string;
  latitude: number;
  longitude: number;
  address: string;
  availability: boolean;
  operator: Operator;
  slots: any[]; // Later define a Slot interface
}

interface ChargingStationRequest {
    name: string;
    latitude: number;
    longitude: number;
    operatorId: number;
}

interface BookingRequest {
    driverId: number;
    slotId: number;
    startTime: string;
}

interface BookingResponse {
  bookingId: number;
  slot: {
    power: number;
    pricePerKWh: number;
    chargingSpeed: string;
    station: {
      name: string;
      address: string;
    };
  };
}

interface ChargingStationResponse {
  stationId: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  stationSlotChargingSpeeds: string[];
}

interface ChargingStationsResponse {
  stations: ChargingStationResponse[];
}

interface AvailableSlot {
  slotId: number;
  startTime: string;
}

interface ChargingSlotsResponse {
  availableSlotMapping: AvailableSlot[];
  pricePerKWh: number;
}

export type { Operator, ChargingStation, ChargingStationRequest, BookingRequest, BookingResponse, ChargingStationsResponse, AvailableSlot, ChargingSlotsResponse };
