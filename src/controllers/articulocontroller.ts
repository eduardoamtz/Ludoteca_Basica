import { Request, Response } from "express";
import { ArticuloModel } from "../models/articulo";

export class ArticuloController {

  static async crear(req: Request, res: Response) {
    try {
    if (!req.body.nombre || req.body.nombre.trim() === "") {
      return res.status(400).json({
        status: "error",
        code: "400",
        message: "El nombre es obligatorio",
        data: null
      });
    }

    if (req.body.cantidad < 0) {
      return res.status(400).json({
        status: "error",
        code: "400",
        message: "La cantidad debe ser un numero positivo",
        data: null
      });
    }
      const articulo = await ArticuloModel.crear(req.body);
      res.json({
        status: "success",
        code: "201",
        message: "Artículo registrado",
        data: articulo
      });
    } catch (error) {
      console.error("Error al registrar el artículo:", error);
      res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al registrar el artículo",
        data: null
      });
    }
  }

  static async listar(_: Request, res: Response) {
    try {
      const articulos = await ArticuloModel.listar();
      res.json({
        status: "success",
        code: "200",
        message: "Lista de artículos",
        data: articulos
      });
    } catch (error) {
      console.error("Error al listar los artículos:", error);
      res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al listar los artículos",
        data: null
      });
    }
  }

  static async buscar(req: Request, res: Response) {
    try {
      const { q } = req.query;
      if (!q || typeof q !== "string") {
        return res.status(400).json({
          status: "error",
          code: "400",
          message: "Parámetro de búsqueda requerido",
          data: null
        });
      }
      const articulos = await ArticuloModel.buscar(q);
      res.json({
        status: "success",
        code: "200",
        message: "Resultados de búsqueda",
        data: articulos
      });
    } catch (error) {
      console.error("Error al buscar los artículos:", error);
      res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor",
        data: null
      });
    }
  }

  static async obtener(req: Request, res: Response) {
    try {
      const articulo = await ArticuloModel.obtenerPorId(Number(req.params.id));

      if (!articulo)
        return res.json({
          status: "false",
          code: "404",
          message: "No encontrado",
          data: null
        });

      res.json({
        status: "success",
        code: "200",
        message: "Artículo encontrado",
        data: articulo
      });

    } catch (error) {
      console.error("Error al obtener el artículo:", error);
      res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al obtener el artículo",
        data: null
      });
    }
  }

  static async actualizar(req: Request, res: Response) {
    try {
    if (!req.body.nombre || req.body.nombre.trim() === "") {
      return res.status(400).json({
        status: "error",
        code: "400",
        message: "El nombre es obligatorio",
        data: null
      });
    }

    if (req.body.cantidad < 0) {
      return res.status(400).json({
        status: "error",
        code: "400",
        message: "La cantidad debe ser un numero positivo",
        data: null
      });
    }
      const articulo = await ArticuloModel.actualizar(
        Number(req.params.id),
        req.body
      );

      res.json({
        status: "success",
        code: "200",
        message: "Artículo actualizado",
        data: articulo
      });

    } catch (error) {
      console.error("Error al actualizar el artículo:", error);
      res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al actualizar el artículo",
        data: null
      });
    }
  }

}
