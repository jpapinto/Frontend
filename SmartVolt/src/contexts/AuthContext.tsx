import { createContext, useContext, useState, type ReactNode } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import {
  type LoginCredentials
} from '../api';
import {
  logInAPI,
  logOutAPI,
} from '../api';

interface AuthContextType {
  axiosInstance: any;
    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
  // other methods like signup, reset password, etc.
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider = ({ children }: AuthProviderProps) => {
  const tokenName = "sv_token";
  const navigate = useNavigate();
  const [token, setToken] = useState<string>(Cookies.get(tokenName) || "");

  const host_protocol = "http";
  const host_name = import.meta.env.VITE_BACKEND_HOST || "localhost";
  const host_port = "80";
  const endpoints_prefix = "/api/v1";
  const host_url = `${host_protocol}://${host_name}:${host_port}${endpoints_prefix}`;

  console.log("Host URL:", host_url);
  console.log("VITE_BACKEND_HOST:", import.meta.env.VITE_BACKEND_HOST);

  // axios config
  const axiosInstance = axios.create({
    baseURL: host_url,
    headers: {
      "Content-Type": "application/json",
    },
  });


  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401) {
          navigate('/login');
      }
      return Promise.reject(error);
    }
  );

    // login method
    const login = async (credentials: LoginCredentials) => {
      try {
          const response = await logInAPI(axiosInstance, credentials.email, credentials.password);

          setToken(response.data.token);
          Cookies.set(tokenName, response.data.token, { expires: 15, secure: false, sameSite: 'strict' });
          axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${response.data.token}`;

          if (response.data.roles.includes("ROLE_STATION_OPERATOR")) {
            navigate('/operator'); // navigate to station page
          } else {
            navigate("/service/stations-map")
          }

      } catch (error) {
          console.log('Login error:', error);
          throw error;
      }
    };

    // logout method
    const logout = async () => {
      try {
        await logOutAPI(axiosInstance);
        navigate('/login'); // navigate to login page
      } catch (error) {
        console.log('Logout error:', error);
      }
    };

  const value = {
    axiosInstance,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// custom hook to use auth context
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export { AuthProvider, useAuth };
