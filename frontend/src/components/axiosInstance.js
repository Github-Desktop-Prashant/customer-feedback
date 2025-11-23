// src/components/axiosInstance.js
// Reusable axios instance using baseURL from Vite env
import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // You can add headers, interceptors, etc. here
});

export default axiosInstance; 