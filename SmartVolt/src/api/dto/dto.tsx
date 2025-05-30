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

export type { Operator, ChargingStation, ChargingStationRequest, LoginCredentials, LoginResponse };
