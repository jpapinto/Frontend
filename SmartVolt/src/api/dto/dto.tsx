interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  userId: number;
  name: string;
  email: string;
  roles: string[];
}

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
  address: string;
  latitude: number;
  longitude: number;
}

interface BookingRequest {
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

interface ChargingStationSlotRequest {
  pricePerKWh: number;
  chargingSpeed: string;
}

interface ChargingSlot {
  slotId: number;
  power: number;
  pricePerKWh: number;
  chargingSpeed: string;
  station: ChargingStation;
}

interface Booking {
  bookingId: number;
  driver: {
    userId: number;
    name: string;
    email: string;
    password: string;
    roles: string[];
  };
  slot: {
    slotId: number;
    pricePerKWh: number;
    power: number;
    chargingSpeed: string;
    station: {
      stationId: number;
      name: string;
      latitude: number;
      longitude: number;
      address: string;
      availability: boolean;
      operator: {
        userId: number;
        name: string;
        email: string;
        password: string;
        roles: string[];
      };
    };
    locked: boolean;
  };
  startTime: string;
  status: string;
  cost: number;
  chargingSession: any | null;
  payment: any | null;
  createdAt: string;
}

export type {
  Operator,
  ChargingStation,
  ChargingStationRequest,
  LoginCredentials,
  LoginResponse,
  BookingRequest,
  BookingResponse,
  ChargingStationsResponse,
  AvailableSlot,
  ChargingSlotsResponse,
  ChargingStationSlotRequest,
  ChargingSlot,
  Booking,
};
