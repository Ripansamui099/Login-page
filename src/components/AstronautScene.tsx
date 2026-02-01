import { motion } from "framer-motion";
import astronautImage from "@/assets/astronaut.png";

interface AstronautSceneProps {
  showContainer?: boolean;
}

const AstronautScene = ({ showContainer = true }: AstronautSceneProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      className={`w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center overflow-visible relative ${showContainer ? 'astronaut-container' : ''}`}
    >
      {/* Astronaut glow aura */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-64 h-64 md:w-80 md:h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(270 60% 50% / 0.3) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Floating Astronaut - Bigger size */}
      <motion.img
        src={astronautImage.src}
        alt="Floating Astronaut"
        className="relative z-10 w-full h-full object-contain drop-shadow-2xl scale-150"
        animate={{
          y: [0, -20, 0],
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          filter: "drop-shadow(0 0 40px hsl(270 60% 50% / 0.4))",
        }}
      />
    </motion.div>
  );
};

export default AstronautScene;
