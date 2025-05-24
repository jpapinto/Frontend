import type { AxiosInstance } from "axios";
import type { ChargingStation, ChargingStationRequest, BookingRequest, BookingResponse } from ".";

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
}

const getChargingStations = async (
  axiosInstance: AxiosInstance,
  operatorId: number
) => {
  try {
    const response = await axiosInstance.get<ChargingStation[]>(
      `/stations?operatorId=${operatorId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching charging stations:", error);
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
}


const finalizeBookingPayment = async (
  axiosInstance: AxiosInstance,
  bookingId: number
) => {
  try {
    const response = await axiosInstance.post(`/bookings/${bookingId}/finalize-payment`);
    return response.data;
  } catch (error) {
    console.error("Error finalizing booking payment:", error);
    throw error;
  }
}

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
}

const getChargingSlotsByStationId = async (
  axiosInstance: AxiosInstance,
  stationId: number,
  chargingSpeed: string,
  date: string
) => {
  try {
    const response = await axiosInstance.get(`/stations/${stationId}/slots`, {
      params: {
        chargingSpeed,
        date
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching charging slots:", error);
    throw error;
  }
}

export { getChargingStations, postChargingStation, createBooking, finalizeBookingPayment, cancelBooking, getChargingSlotsByStationId };
