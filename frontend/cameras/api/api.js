import axios from "axios";

const API = "http://localhost:8000";

export const addCamera = (data) =>
  axios.post(`${API}/cameras`, data);

export const connectCamera = (id) =>
  axios.post(`${API}/cameras/${id}/connect`);

export const streamUrl = (id) =>
  `${API}/cameras/${id}/stream`;
