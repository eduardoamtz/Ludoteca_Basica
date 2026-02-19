import { pool } from "../db/conexion_db";
import { JuegoQueries } from "./juego_query";

export interface Juego {
  id?: number;
  nombre: string;
  categoria: string;
  edad_minima: number;
  disponible?: boolean;
  cantidad: number;
}

export class JuegoModel {

  static async crear(juego: Juego) {
    const result = await pool.query( JuegoQueries.crear,
      [juego.nombre, juego.categoria, juego.edad_minima, true, juego.cantidad]
    );
    return result.rows[0];
  }

  static async listar() {
    const result = await pool.query(JuegoQueries.listar);
    return result.rows;
  }

  static async buscar(texto: string) {
  const query = JuegoQueries.buscar;
    const values = [`%${texto}%`];
    const result = await pool.query(query, values);
    return result.rows;
  }

  static async obtenerPorId(id: number) {
    const result = await pool.query( JuegoQueries.obtenerPorId, [id] );
    return result.rows[0];
  }

  static async actualizar(id: number, juego: Juego) {
    const result = await pool.query( JuegoQueries.actualizar,
      [juego.nombre, juego.categoria, juego.edad_minima, juego.disponible, juego.cantidad, id]
    );
    return result.rows[0];
  }

}
