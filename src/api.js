import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000"
});

export async function fetchSales() {
  const { data } = await api.get("/sales");
  return data.map(item => ({ ...item, date: item.date }));
}
