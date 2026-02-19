import axios from "axios";
import { Juego } from "../types/juego";

const API_URL = "http://localhost:3000/api";

export const getJuegos = async (): Promise<Juego[]> => {
  const response = await axios.get(`${API_URL}/juegos`);
  return response.data.data; 
};
