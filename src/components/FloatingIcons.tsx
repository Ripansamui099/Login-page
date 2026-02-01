import { motion } from "framer-motion";
import { Rocket, Earth, Eclipse } from "lucide-react";

export const FloatingIcons = () => {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1]">
            {/* Eclipse: Top - Right to Left */}
            <motion.div
                initial={{ x: "110vw", opacity: 0.6 }}
                animate={{
                    x: "-10vw",
                    opacity: [0.6, 1, 1, 0.6]
                }}
                transition={{
                    duration: 19,
                    repeat: Infinity,
                    ease: "linear",
                    delay: -2,
                }}
                className="absolute left-0 top-[5%] text-yellow-500 drop-shadow-[0_0_25px_rgba(234,179,8,0.6)]"
            >
                <Eclipse size={78} />
            </motion.div>

            {/* Earth: Down - Right to Left */}
            <motion.div
                initial={{ x: "110vw", opacity: 0.6 }}
                animate={{
                    x: "-10vw",
                    opacity: [0.6, 1, 1, 0.6]
                }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "linear",
                    delay: -12,
                }}
                className="absolute left-0 bottom-[15%] text-blue-500 drop-shadow-[0_0_25px_rgba(59,130,246,0.6)]"
            >
                <Earth size={72} />
            </motion.div>

            {/* Rocket: Middle - Left to Right */}
            <motion.div
                initial={{ x: "-10vw", opacity: 0.6 }}
                animate={{
                    x: "110vw",
                    opacity: [0.6, 1, 1, 0.6]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                    delay: -8,
                }}
                className="absolute left-0 top-[50%] text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.6)]"
            >
                <Rocket size={84} />
            </motion.div>
        </div>
    );
};

export default FloatingIcons;
