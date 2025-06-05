import type { AxiosInstance } from "axios";
import type {
  ChargingStation,
  ChargingStationRequest,
  LoginResponse,
  BookingRequest,
  BookingResponse,
  ChargingStationsResponse,
  ChargingSlotsResponse,
  ChargingStationSlotRequest,
  ChargingSlot,
  Booking,
  ChargingHistoryResponse,
  OperatorSessionsResponse,
  OperatorEnergyResponse,
  UserInfoResponse,
  ConsumptionResponse,
  SpendingResponse
} from ".";

const logInAPI = async (
  axiosInstance: AxiosInstance,
  email: string,
  password: string
) => {
  try {
    const response = await axiosInstance.post<LoginResponse>(
      "/auth/sign-in",
      {
        email: email,
        password: password,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response;
  } catch (error) {
    console.log("Error logging in:", error);
    throw error;
  }
};

const postChargingStation = async (
  axiosInstance: AxiosInstance,
  chargingStation: ChargingStationRequest
) => {
  try {
    const response = await axiosInstance.post<ChargingStation>(
      "/stations",
      chargingStation
    );
    return response.data;
  } catch (error) {
    console.error("Error creating charging station:", error);
    throw error;
  }
};

const getChargingStations = async (axiosInstance: AxiosInstance) => {
  try {
    const response = await axiosInstance.get<ChargingStation[]>(`/stations`);
    return response.data;
  } catch (error) {
    console.error("Error fetching charging stations:", error);
    throw error;
  }
};

const updateChargingStationStatus = async (
  axiosInstance: AxiosInstance,
  stationId: number,
  status: boolean
) => {
  try {
    const response = await axiosInstance.patch<ChargingStation>(
      `/stations/${stationId}/status?activate=${status}`
    );
    return response.data;
  } catch (error) {
    console.error("Error updating charging station status:", error);
    throw error;
  }
};

const createBooking = async (
  axiosInstance: AxiosInstance,
  booking: BookingRequest
): Promise<BookingResponse> => {
  const response = await axiosInstance.post<BookingResponse>(
    "/bookings/start-payment",
    booking
  );
  return response.data;
};

const finalizeBookingPayment = async (
  axiosInstance: AxiosInstance,
  bookingId: number
) => {
  try {
    const response = await axiosInstance.post(
      `/bookings/${bookingId}/finalize-payment`
    );
    return response.data;
  } catch (error) {
    console.error("Error finalizing booking payment:", error);
    throw error;
  }
};

const cancelBooking = async (
  axiosInstance: AxiosInstance,
  bookingId: number
) => {
  try {
    const response = await axiosInstance.delete(`/bookings/${bookingId}`);
    return response.data;
  } catch (error) {
    console.error("Error canceling booking:", error);
    throw error;
  }
};

const getChargingSlotsByStationId = async (
  axiosInstance: AxiosInstance,
  stationId: number,
  chargingSpeed: string,
  date: string
): Promise<ChargingSlotsResponse> => {
  try {
    const response = await axiosInstance.get<ChargingSlotsResponse>(
      `/stations/${stationId}/slots`,
      {
        params: {
          chargingSpeed,
          date,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching charging slots:", error);
    throw error;
  }
};

const getChargingStationsByChargingSpeed = async (
  axiosInstance: AxiosInstance,
  chargingSpeeds: string[]
) => {
  try {
    const response = await axiosInstance.get<ChargingStationsResponse>(
      `/stations/map`,
      {
        params: {
          chargingSpeeds: chargingSpeeds.join(","),
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching charging stations by charging speed:", error);
    throw error;
  }
};

const addChargingStationSlot = async (
  axiosInstance: AxiosInstance,
  stationId: number,
  slot: ChargingStationSlotRequest
): Promise<ChargingSlot> => {
  try {
    const response = await axiosInstance.post<ChargingSlot>(
      `/stations/${stationId}/slots`,
      slot
    );
    return response.data;
  } catch (error) {
    console.error("Error adding charging station slot:", error);
    throw error;
  }
}

const getBookingsToUnlock = async (
  axiosInstance: AxiosInstance
) => {
  try {
    const response = await axiosInstance.get<Booking[]>(
      `/bookings/current-bookings`
    );
    console.log("Bookings to unlock:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching bookings to unlock:", error);
    throw error;
  }
};

const unlockBooking = async (
  axiosInstance: AxiosInstance,
  bookingId: number
) => {
  try {
    const response = await axiosInstance.patch(`/bookings/${bookingId}/unlock`);
    return response.data;
  } catch (error) {
    console.error("Error unlocking booking:", error);
    throw error;
  }
};

const getUserBookings = async (
  axiosInstance: AxiosInstance
) => {
  try {
    const response = await axiosInstance.get<ChargingHistoryResponse[]>(
      `/users/bookings`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching user bookings:", error);
    throw error;
  }
};

const getSessions = async (
  axiosInstance: AxiosInstance
): Promise<OperatorSessionsResponse> => {
  try {
    const response = await axiosInstance.get<OperatorSessionsResponse>(
      `/sessions`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching operator sessions:", error);
    throw error;
  }
}

const getEnergy = async (
  axiosInstance: AxiosInstance
): Promise<OperatorEnergyResponse> => {
  try {
    const response = await axiosInstance.get<OperatorEnergyResponse>(
      `/bookings/consumption`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching operator energy data:", error);
    throw error;
  }
}

const getUserConsumption = async (
  axiosInstance: AxiosInstance
) => {
  try {
    const response = await axiosInstance.get<ConsumptionResponse>(
      `/users/consumption`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching user consumption:", error);
    throw error;
  }
}

const getUserSpending = async (
  axiosInstance: AxiosInstance
) => {
  try {
    const response = await axiosInstance.get<SpendingResponse>(
      `/users/spending`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching user spending:", error);
    throw error;
  }
}

const getUserInfo = async (
  axiosInstance: AxiosInstance
): Promise<UserInfoResponse> => {
  try {
    const response = await axiosInstance.get<UserInfoResponse>(
      `/users`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching user info:", error);
    throw error;
  }
}

const getBooking = async (
  axiosInstance: AxiosInstance,
  bookingId: number
): Promise<Booking> => {
  try {
    const response = await axiosInstance.get<Booking>(
      `/bookings/${bookingId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching booking:", error);
    throw error;
  }
}

export {
  logInAPI,
  getChargingStations,
  postChargingStation,
  updateChargingStationStatus,
  createBooking,
  finalizeBookingPayment,
  cancelBooking,
  getChargingSlotsByStationId,
  getChargingStationsByChargingSpeed,
  addChargingStationSlot,
  getBookingsToUnlock,
  unlockBooking,
  getUserBookings,
  getSessions,
  getEnergy,
  getUserConsumption,
  getUserSpending,
  getUserInfo,
  getBooking
};
