import api from "./api";

export const fetchUsers = async () => {
  const { data: users } = await api.get(`users`);
  return users;
};
