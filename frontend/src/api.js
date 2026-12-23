import axios from "axios";

const API = axios.create({
    baseURL: "https://tatkal-ticket-exchange.onrender.com/api",
});

export default API;
