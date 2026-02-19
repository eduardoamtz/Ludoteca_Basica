import { Input } from "@material-tailwind/react";

interface NavbarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function Navbar({ value, onChange}: NavbarProps) {


  return (
    <div className="w-full md:w-1/2">
      <Input
        label="Buscar por nombre o descripción"
        value={value}
        onChange={(e) => onChange(e.target.value)} onResize={undefined} onResizeCapture={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} crossOrigin={undefined}      />
    </div>
  );
}
