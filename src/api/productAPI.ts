import axiosClinet from "./axiosClinet";

const productApi = {
  getAll() {
    const url = "product";
    return axiosClinet.get(url);
  },
};

export default productApi;
