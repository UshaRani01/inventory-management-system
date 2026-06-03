import axios from "axios";

const api = axios.create({
  baseURL: "https://inventory-backend-7u4c.onrender.com"
});

export default api;