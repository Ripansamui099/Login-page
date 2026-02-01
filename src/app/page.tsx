"use client";

import { motion } from "framer-motion";
import LoginCard from "@/components/LoginCard";
import AstronautScene from "@/components/AstronautScene";
import KonvaBackground from "@/components/KonvaBackground";
import FloatingIcons from "@/components/FloatingIcons";

export default function Home() {
    return (
        <div className="min-h-screen w-full bg-background relative overflow-hidden flex items-center justify-center">
            {/* Animated Background */}
            <KonvaBackground />
            <FloatingIcons />

            {/* Main Container */}
            <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center p-4">
                {/* Left Side - Login Form */}
                <div className="flex items-center justify-center lg:justify-start">
                    <LoginCard />
                </div>

                {/* Right Side - Astronaut */}
                <div className="hidden lg:flex items-center justify-center relative">
                    <AstronautScene showContainer={false} />
                </div>
            </div>
        </div>
    );
}
