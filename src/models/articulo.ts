import { pool } from "../db/conexion_db";
import { ArticuloQueries } from "./articulo_query";


export interface Articulo {
  id?: number;
  nombre: string;
  descripcion: string;
  cantidad: number;
  estado: string;
}

export class ArticuloModel {

  static async crear(articulo: Articulo) {
    const result = await pool.query( ArticuloQueries.crear,
      [
        articulo.nombre,
        articulo.descripcion,
        articulo.cantidad,
        articulo.estado
      ]
    );
    return result.rows[0];
  }

  static async listar() {
    const result = await pool.query( ArticuloQueries.listar);
    return result.rows;
  }

  static async buscar(texto: string) {
  const query = ArticuloQueries.buscar;

  const values = [`%${texto}%`];

  const result = await pool.query(query, values);
  return result.rows;
}

  static async obtenerPorId(id: number) {
    const result = await pool.query( ArticuloQueries.obtenerPorId, [id] );
    return result.rows[0];
  }

  static async actualizar(id: number, articulo: Articulo) {
    const result = await pool.query( ArticuloQueries.actualizar,
      [
        articulo.nombre,
        articulo.descripcion,
        articulo.cantidad,
        articulo.estado,
        id
      ]
    );
    return result.rows[0];
  }

}
