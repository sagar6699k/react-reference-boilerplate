import api from "./api";


export const login = async (payload: {
  username: string;
  password: string;
  expiresInMins?: number;
}) => {
  try {
    const { data } = await api.post("/auth/login", payload);

    // store only access token
    localStorage.setItem("access_token", data.accessToken);

    return data;
  } catch (error: any) {
    console.error("Login failed:", error?.response?.data || error.message);
    throw error?.response?.data || { message: "Login failed" };
  }
};

export const getCurrentUser = async () => {
  try {
    const { data } = await api.get("/auth/me");
    return data;
  } catch (error: any) {
    console.error("Fetch user failed:", error?.response?.data);
    throw error?.response?.data || { message: "Unable to fetch user" };
  }
};


export const refreshAuthSession = async () => {
  try {
    const { data } = await api.post("/auth/refresh", {
      expiresInMins: 30,
    });

    localStorage.setItem("access_token", data.accessToken);

    return data;
  } catch (error: any) {
    console.error("Refresh failed:", error?.response?.data);
    throw error?.response?.data || { message: "Session expired" };
  }
};


export const logout = async () => {
  try {
    localStorage.removeItem("access_token");
    return true;
  } catch (error) {
    console.error("Logout error", error);
    return false;
  }
};
