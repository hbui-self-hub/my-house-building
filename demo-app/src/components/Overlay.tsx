"use client";

import { motion, AnimatePresence } from "framer-motion";
import { BoxSelect, Droplet, Home, Sun, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const wallColors = [
  { name: "White Plaster", value: "#ffffff" },
  { name: "Concrete Gray", value: "#94a3b8" },
  { name: "Warm Sand", value: "#f5cca0" },
  { name: "Charcoal", value: "#334155" }
];

const roofColors = [
  { name: "Slate Black", value: "#1e293b" },
  { name: "Terracotta", value: "#9c3615" },
  { name: "Steel Blue", value: "#3b82f6" },
  { name: "Forest Green", value: "#166534" }
];

export default function Overlay({
  wallColor,
  setWallColor,
  roofColor,
  setRoofColor,
}: {
  wallColor: string;
  setWallColor: (c: string) => void;
  roofColor: string;
  setRoofColor: (c: string) => void;
}) {
  const [activeMenu, setActiveMenu] = useState<"wall" | "roof" | null>(null);

  return (
    <>
      <header className="flex items-center justify-between pointer-events-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/30 text-white">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">ArchViz Studio</h1>
            <p className="text-xs text-slate-400 font-medium tracking-wide uppercase">3D Configurator</p>
          </div>
        </motion.div>

        <motion.button 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 backdrop-blur-md border border-white/20 p-2 rounded-full text-white hover:bg-white/20 transition-colors"
        >
          <Sun className="w-5 h-5" />
        </motion.button>
      </header>

      <div className="flex-1 flex items-center justify-end pointer-events-none">
        {/* Expanded Menu Panel */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              className="mr-6 pointer-events-auto bg-slate-900/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl w-64 shadow-2xl"
            >
              <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                {activeMenu === "wall" ? "Wall Materials" : "Roof Materials"}
              </h3>
              <div className="flex flex-col gap-3">
                {(activeMenu === "wall" ? wallColors : roofColors).map((color) => {
                  const isActive = (activeMenu === "wall" ? wallColor : roofColor) === color.value;
                  return (
                    <button
                      key={color.name}
                      onClick={() => activeMenu === "wall" ? setWallColor(color.value) : setRoofColor(color.value)}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isActive 
                          ? "border-blue-500 bg-blue-500/10" 
                          : "border-white/5 hover:border-white/20 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full shadow-inner border border-black/20" style={{ backgroundColor: color.value }} />
                        <span className="text-slate-200 text-sm font-medium">{color.name}</span>
                      </div>
                      {isActive && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="pointer-events-auto bg-white/5 backdrop-blur-xl border border-white/10 p-3 rounded-3xl flex flex-col gap-3 shadow-2xl"
        >
          <button 
            onClick={() => setActiveMenu(activeMenu === "wall" ? null : "wall")}
            className={`p-3 rounded-2xl transition-all shadow-sm ${activeMenu === "wall" ? "bg-blue-500 text-white" : "bg-white/10 hover:bg-white/20 text-slate-300"}`}
            title="Wall Material"
          >
            <BoxSelect className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setActiveMenu(activeMenu === "roof" ? null : "roof")}
            className={`p-3 rounded-2xl transition-all shadow-sm ${activeMenu === "roof" ? "bg-blue-500 text-white" : "bg-white/10 hover:bg-white/20 text-slate-300"}`}
            title="Roof Material"
          >
            <Droplet className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      <footer className="pointer-events-auto border-t border-white/10 pt-4 mt-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="bg-slate-900/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 text-sm text-slate-300 font-medium">
            Drag to rotate • Scroll to zoom
          </div>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-semibold tracking-wide shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-1">
            Request Quote
          </button>
        </motion.div>
      </footer>
    </>
  );
}
