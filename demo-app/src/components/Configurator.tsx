"use client";

import { useState } from "react";
import HouseCanvas from "./HouseCanvas";
import Overlay from "./Overlay";

export default function Configurator() {
  const [wallColor, setWallColor] = useState<string>("#ffffff");
  const [roofColor, setRoofColor] = useState<string>("#1e293b");

  return (
    <div className="relative w-full h-full bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <HouseCanvas wallColor={wallColor} roofColor={roofColor} />
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-12">
        <Overlay 
          wallColor={wallColor} 
          setWallColor={setWallColor} 
          roofColor={roofColor} 
          setRoofColor={setRoofColor} 
        />
      </div>
    </div>
  );
}
