import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // Make sure backend is running on 5000
});

export default API;
