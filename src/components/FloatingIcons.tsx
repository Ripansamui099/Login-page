"use client";

import { Rocket, Earth, Eclipse } from "lucide-react";
import { motion } from "framer-motion";

export const FloatingIcons = () => {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
            {/* Eclipse: Top - Right to Left */}
            <motion.div
                initial={{ x: "100vw" }}
                animate={{ x: "-10vw" }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute top-[5%] text-yellow-500 drop-shadow-[0_0_25px_rgba(234,179,8,0.6)]"
            >
                <Eclipse size={78} />
            </motion.div>

            {/* Earth: Down - Right to Left */}
            <motion.div
                initial={{ x: "100vw" }}
                animate={{ x: "-10vw" }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 2,
                }}
                className="absolute bottom-[15%] text-blue-500 drop-shadow-[0_0_25px_rgba(59,130,246,0.6)]"
            >
                <Earth size={72} />
            </motion.div>

            {/* Rocket: Middle - Left to Right */}
            <motion.div
                initial={{ x: "-10vw" }}
                animate={{ x: "100vw" }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 5,
                }}
                className="absolute top-[50%] text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.6)]"
            >
                <Rocket size={84} />
            </motion.div>
        </div>
    );
};

export default FloatingIcons;
