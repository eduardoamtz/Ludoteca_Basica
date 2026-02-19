import { Router } from "express";
import { JuegoController } from "../controllers/juegocontroller";

const router = Router();

router.get("/", JuegoController.listar);
router.get("/buscar", JuegoController.buscar);
router.get("/:id", JuegoController.obtener);
router.post("/", JuegoController.crear);
router.put("/:id", JuegoController.actualizar);

export default router;
