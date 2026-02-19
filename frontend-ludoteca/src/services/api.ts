const API_URL = "http://localhost:3000/api";

export const getJuegos = async () => {
  const res = await fetch(`${API_URL}/juegos`);
  const data = await res.json();
  return data.data;
};

export const getArticulos = async () => {
  const res = await fetch(`${API_URL}/articulos`);
  const data = await res.json();
  return data.data;
};
