import express from "express";
import juegoRoutes from "./routes/juegoroutes";
import articuloRoutes from "./routes/articuloroutes";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/juegos", juegoRoutes);
app.use("/api/articulos", articuloRoutes);

export default app;
