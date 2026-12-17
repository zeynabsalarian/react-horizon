import api from "./api";
import apiFakeStore from "./apifakestore";

export const getAllProducts = async () => {
  const { data } = await api.get("users");

  return data;
};
export const getTestProducts = async () => {
  const { data } = await apiFakeStore.get("products");

  return data;
};
