// src/utils/axiosInstance.js
import axios from "axios";

const instance = axios.create({
  baseURL: "/api", // thanks to Vite proxy
  timeout: 30000,
  withCredentials: true // CRITICAL: Allows Cookeis to be sent/recieved
});

// attach token automatically
// instance.interceptors.request.use((config) => {
//   // const token = localStorage.getItem("token");
//   // //console.log(token);
//   // if (token) {
//   //   config.headers.Authorization = `Bearer ${token}`;
//   // }
//   return config;
// });

export default instance;
