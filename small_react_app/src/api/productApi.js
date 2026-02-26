import axios from "axios";

const API = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 5000,
});

export const getProducts = async () => {
  const res = await API.get("/products");
  return res.data;
};