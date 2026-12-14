import { axiosInstance } from "../../../../../../day22-ecom-layered-architecture/src/config/axiosInstance";

export const logginUserApi = async (credentials) => {
  try {
    let res = await axiosInstance.post("/auth/login", credentials);
    console.log("response from login api", res);
    localStorage.setItem("accessToken", res.data.accessToken);
    return res.data;
  } catch (error) {
    console.log("error in login api", error);
  }
};

export const hydrateUser = async () => {
  let token = localStorage.getItem("accessToken");
  try {
    let res = await axiosInstance.get("/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("response from hydration api", res);
    return res.data;
  } catch (error) {
    console.log("error in hydration api", error);
  }
};
