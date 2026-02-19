import {
  Card,
  CardBody,
  Typography,
  Chip
} from "@material-tailwind/react";

interface Article {
  id: number;
  nombre: string;
  descripcion: string;
  cantidad: number;
}

interface Props {
  articulo: Article;
}

export default function ArticleCard({ articulo }: Props) {
  return (
    <Card className="shadow-lg" placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
      <CardBody placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
        <Typography variant="h6" placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>{articulo.nombre}</Typography>

        <Typography className="text-sm text-gray-600" placeholder={undefined} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
          {articulo.descripcion}
        </Typography>

        <div className="mt-2">
          <Chip
            color={articulo.cantidad > 0 ? "blue" : "red"}
            value={`Stock: ${articulo.cantidad}`}
          />
        </div>
      </CardBody>
    </Card>
  );
}
