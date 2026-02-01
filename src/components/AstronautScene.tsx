"use client";

import { motion } from "framer-motion";
import astronautImage from "@/assets/astronaut.png";

interface AstronautSceneProps {
  showContainer?: boolean;
}

const AstronautScene = ({ showContainer = true }: AstronautSceneProps) => {
  return (
    <div
      className={`w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center overflow-visible relative ${showContainer ? 'astronaut-container' : ''}`}
    >
      {/* Astronaut glow aura */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-64 h-64 md:w-80 md:h-80 rounded-full animate-pulse"
          style={{
            background: "radial-gradient(circle, hsl(270 60% 50% / 0.3) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Floating Astronaut - Bigger size */}
      <img
        src={astronautImage.src}
        alt="Floating Astronaut"
        className="relative z-10 w-full h-full object-contain drop-shadow-2xl scale-150 animate-[float_6s_ease-in-out_infinite]"
        style={{
          filter: "drop-shadow(0 0 40px hsl(270 60% 50% / 0.4))",
        }}
      />
    </div>
  );
};

export default AstronautScene;
