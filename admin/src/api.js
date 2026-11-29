import axios from "axios";

const api=axios.create({
     baseURL: import.meta.env.VITE_API_URL,
      withCredentials: true
})
console.log("Base URL:", api.defaults.baseURL);

export default api;


// https://ecommerce-project-wl3e.onrender.com
