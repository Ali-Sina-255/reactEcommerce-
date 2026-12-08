import axios from "axios";

const axiosClinet = axios.create({
  baseURL: "",
  withCredentials: true,
});

export default axiosClinet;
