import {
  Card,
  CardBody,
  Typography,
  Chip,
} from "@material-tailwind/react";

import { Juego } from "../types/juego";

interface Props {
  juego: Juego;
}

export default function GameCard({ juego }: Props) {
  return (
    <Card className="w-full max-w-md shadow-lg hover:shadow-xl transition duration-300" placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
      <CardBody placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
        <Typography variant="h6" className="mb-2 font-bold" placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
          {juego.nombre}
        </Typography>

        <Typography className="text-sm text-gray-600" placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
          Categoría: {juego.categoria}
        </Typography>

        <Typography className="text-sm" placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
          Edad mínima: {juego.edad_minima} años
        </Typography>

        <div className="mt-4">
          <Chip
            color={juego.disponible ? "green" : "red"}
            value={juego.disponible ? "Disponible" : "No disponible"}
          />
        </div>
      </CardBody>
    </Card>
  );
}
