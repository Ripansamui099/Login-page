"use client";

import { motion } from "framer-motion";
import LoginCard from "@/components/LoginCard";
import AstronautScene from "@/components/AstronautScene";
import KonvaBackground from "@/components/KonvaBackground";
import FloatingIcons from "@/components/FloatingIcons";

export default function Home() {
    return (
        <div className="min-h-screen w-full bg-background relative overflow-hidden">
            {/* Animated Background */}
            <KonvaBackground />
            <FloatingIcons />

            {/* Main Container */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 min-h-screen flex items-center justify-center p-4 md:p-8"
            >
                {/* Content Grid - No outer border */}
                <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Side - Login Form with white border */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex items-center justify-center lg:justify-start"
                    >
                        <LoginCard />
                    </motion.div>

                    {/* Right Side - Astronaut with subtle white border container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="hidden lg:flex items-center justify-center relative"
                    >
                        <AstronautScene showContainer={false} />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
