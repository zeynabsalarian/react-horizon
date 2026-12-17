import axios from "axios";
import { toast } from "sonner";

const apiFakeStore = axios.create({
  baseURL: "https://fakestoreapi.com/",
  // withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },

  timeout: 5000,
});

apiFakeStore.interceptors.response.use(
  (response) => response,

  (error) => {
    switch (error.code) {
      case "ECONNABORTED": {
        toast("درخواست بیش از حد طول کشید");
        break;
      }
      case "ERR_NETWORK": {
        toast("مشکلی در ارتباط وجود دارد");
        break;
      }
    }

    switch (error.response?.status) {
      case 401: {
        // toast("دسترسی غیرمجاز");
        // Logout - Token
        break;
      }
      case 403: {
        toast("دسترسی غیرمجاز");
        break;
      }
      case 500: {
        toast("خطایی در سرور رخ داده است");
        break;
      }
    }

    return Promise.reject(error);
  },
);

export default apiFakeStore;
