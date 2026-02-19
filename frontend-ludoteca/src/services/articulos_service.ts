import axios from "axios";
import { Articulo } from "../types/articulo";

const API_URL = "http://localhost:3000/api";

export const getArticulos = async (): Promise<Articulo[]> => {
  const response = await axios.get(`${API_URL}/articulos`);
  return response.data.data;
};
