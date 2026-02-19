import { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import GameCard from "../components/juegocard";
import ArticleCard from "../components/articulocard";
import { getJuegos } from "../services/juegos_service";
import { getArticulos } from "../services/articulos_service";
import axios from "axios";
import { Juego } from "../types/juego";
import { Articulo } from "../types/articulo";

export default function Home() {
  const [juegos, setJuegos] = useState<Juego[]>([]);
  const [articulos, setArticulos] = useState<Articulo[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [filtroDisponibilidad, setFiltroDisponibilidad] = useState<
  "todos" | "disponibles" | "noDisponibles"
>("todos");

  //Cargar todos
  useEffect(() => {
    const fetchData = async () => {
      try {
        const juegosData = await getJuegos();
        const articulosData = await getArticulos();

        setJuegos(juegosData);
        setArticulos(articulosData);
      } catch (error) {
        console.error("Error al obtener datos:", error);
      }
    };

    fetchData();
  }, []);

  // Buscar cuando cambie search
  useEffect(() => {
    const buscar = async () => {
      if (!search.trim()) {
        const juegosData = await getJuegos();
        const articulosData = await getArticulos();
        setJuegos(juegosData);
        setArticulos(articulosData);
        return;
      }

      try {
        setLoading(true);
        const [juegosRes, articulosRes] = await Promise.all([
          axios.get("http://localhost:3000/api/juegos/buscar", {
            params: { q: search },
          }),
          axios.get("http://localhost:3000/api/articulos/buscar", {
            params: { q: search },
          }),
        ]);

        setJuegos(juegosRes.data.data);
        setArticulos(articulosRes.data.data);

      } catch (error) {
        console.error("Error en búsqueda:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(buscar, 400);
    return () => clearTimeout(debounce);

  }, [search]);

  const filtrarPorDisponibilidad = <T extends { cantidad: number }>(
  items: T[] ) => {
    if (filtroDisponibilidad === "disponibles") {
      return items.filter((item) => item.cantidad > 0);
    }

    if (filtroDisponibilidad === "noDisponibles") {
      return items.filter((item) => item.cantidad === 0);
    }

    return items;
  };

const juegosFiltrados = filtrarPorDisponibilidad(juegos);
const articulosFiltrados = filtrarPorDisponibilidad(articulos);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-10">
        Ludoteca
      </h1>

      {/* Barra de búsqueda */}
      <div className="flex justify-center mb-10">
        <div className="w-full max-w-xl">
          <Navbar value={search} onChange={setSearch} />
        </div>
      </div>

      {loading && (
        <p className="text-center mb-6">Buscando...</p>
      )}

      {/* Botones de filtro */}
      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => setFiltroDisponibilidad("disponibles")}
          className={`px-4 py-2 rounded ${
            filtroDisponibilidad === "disponibles"
              ? "bg-blue-600 text-white"
              : "bg-gray-300"
          }`}
        >
          Disponibles
        </button>

        <button
          onClick={() => setFiltroDisponibilidad("noDisponibles")}
          className={`px-4 py-2 rounded ${
            filtroDisponibilidad === "noDisponibles"
              ? "bg-red-600 text-white"
              : "bg-gray-300"
          }`}
        >
          No disponibles
        </button>

        <button
          onClick={() => setFiltroDisponibilidad("todos")}
          className={`px-4 py-2 rounded ${
            filtroDisponibilidad === "todos"
              ? "bg-gray-800 text-white"
              : "bg-gray-300"
          }`}
        >
          Todos
        </button>
      </div>

      {/* Contenido principal */}
      <div className="flex justify-center">
        <div className="grid grid-cols-2 gap-16 w-full max-w-6xl">

          {/* Artículos */}
          <div>
            <h2 className="text-xl font-semibold mb-6 text-center">
              Artículos
            </h2>

            <div className="space-y-6 text-center">
              {articulos.length > 0 ? (
                articulosFiltrados.map((art) => (
                  <ArticleCard key={art.id} articulo={art} />
                ))
              ) : (
                !loading && <p>No se encontraron artículos</p>
              )}
            </div>
          </div>

          {/* Juegos */}
          <div>
            <h2 className="text-xl font-semibold mb-6 text-center">
              Juegos
            </h2>

            <div className="space-y-6 text-center">
              {juegos.length > 0 ? (
                juegosFiltrados.map((juego) => (
                  <GameCard key={juego.id} juego={juego} />
                ))
              ) : (
                !loading && <p>No se encontraron juegos</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
