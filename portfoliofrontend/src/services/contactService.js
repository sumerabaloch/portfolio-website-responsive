import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5006/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendContactMessage = (data) => {
  return API.post("/contact", data);
};