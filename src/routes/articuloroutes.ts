import { Router } from "express";
import { ArticuloController } from "../controllers/articulocontroller";

const router = Router();

router.get("/", ArticuloController.listar);
router.get("/buscar", ArticuloController.buscar);
router.get("/:id", ArticuloController.obtener);
router.post("/", ArticuloController.crear);
router.put("/:id", ArticuloController.actualizar);

export default router;
