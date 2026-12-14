import { axiosInstance } from "../config/axiosinstance";

export const getProductsDataApi = async () => {
  console.log("products api is rendering");
  try {
    let res = await axiosInstance.get("/products");
    return res.data.products;
  } catch (error) {
    console.log("errors in products api", error);
  }
};
