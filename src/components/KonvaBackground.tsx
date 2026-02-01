"use client";

import { Stage, Layer, Image as KonvaImage } from "react-konva";
import { useEffect, useState } from "react";
import useImage from "use-image";
import cyberBg from "@/assets/background.png";

const KonvaBackground = () => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [image] = useImage(cyberBg.src);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 bg-background pointer-events-none">
      <Stage width={dimensions.width} height={dimensions.height} className="absolute inset-0">
        <Layer>
          {image && (
            <KonvaImage
              image={image}
              width={dimensions.width}
              height={dimensions.height}
              fit="cover"
            />
          )}
        </Layer>
      </Stage>
      {/* Overlay gradient for depth and readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(10, 10, 10, 0.6) 100%)",
        }}
      />
    </div>
  );
};

export default KonvaBackground;
