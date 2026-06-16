import axios from "axios";

const api = axios.create({
  baseURL: "https://petpals-backend-1cjr.onrender.com"
});

export default api;