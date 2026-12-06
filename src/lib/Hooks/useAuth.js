import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/";

const useAuth = () => {
  const data = axios.get(`${BASE_URL}users`);
  console.log(data);
};
export default useAuth;
