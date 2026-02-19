import { Request, Response } from "express";
import { JuegoModel } from "../models/juego";

export class JuegoController {


  static async listar(_: Request, res: Response) {
    try {
    const juegos = await JuegoModel.listar();
    res.json({ 
        status: "success",
        code: "200",
        message: "Lista de juegos",
        data: juegos 
    });
    } catch (error) {
        console.error("Error al registrar el juego:", error);
        res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al registrar el juego",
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

    const juegos = await JuegoModel.buscar(q);
    res.json({
      status: "success",
      code: "200",
      message: "Resultados de búsqueda",
      data: juegos
    });
  } catch (error) {
    console.error("Error al buscar juegos:", error);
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
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        status: "error",
        code: "400",
        message: "ID inválido",
        data: null
      });
    }
    const juego = await JuegoModel.obtenerPorId(Number(req.params.id));
    if (!juego) 
        return res.json({ 
            status: "false",
            code: "404",
            message: "No encontrado",
            data: null
        });
    res.json(juego);
    } catch (error) {
        console.error("Error al registrar el juego:", error);
        res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al registrar el juego",
        data: null
      }); 
    }
  }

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
    const juego = await JuegoModel.crear(req.body);
    res.json({
        status: "success",
        code: "201",
        message: "Juego registrado",
        data: juego 
    });    
    
    } catch (error) {
        console.error("Error al registrar el juego:", error);
        res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al registrar el juego",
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
    const juego = await JuegoModel.actualizar(Number(req.params.id), req.body);
    res.json({ 
        status: "success",
        code: "200",
        mensaje: "Juego actualizado",
        data: juego 
    });
    } catch (error) {
        console.error("Error al registrar el juego:", error);
        res.status(500).json({
        status: "error",
        code: "500",
        message: "Error interno del servidor al registrar el juego",
        data: null
      }); 
    }
  }

}
