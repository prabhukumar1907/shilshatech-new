import axios from "axios";

const rawBaseUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
// Use relative /api in dev so requests go through Vite's proxy (avoids browser ERR_UNSAFE_PORT on port 6000)
const BASE_URL = import.meta.env.DEV ? "" : rawBaseUrl;

const publicApiClient = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export default publicApiClient;
