import type { AxiosInstance } from "axios";
import type { ChargingStation, ChargingStationRequest, LoginResponse } from ".";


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

const logOutAPI = async (axiosInstance: AxiosInstance) => {
  try {
    const response = await axiosInstance.post("/auth/sign-out");
    return response;
  } catch (error) {
    console.log("Error logging out:", error);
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
}

const getChargingStations = async (
  axiosInstance: AxiosInstance
) => {
  try {
    const response = await axiosInstance.get<ChargingStation[]>(
      `/stations`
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

export { getChargingStations, postChargingStation, updateChargingStationStatus, logInAPI, logOutAPI };
