import type { AxiosInstance } from "axios";
import type { ChargingStation, ChargingStationRequest } from ".";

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
}

export { getChargingStations, postChargingStation, updateChargingStationStatus };
