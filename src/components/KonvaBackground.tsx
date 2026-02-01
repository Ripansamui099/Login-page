import { Stage, Layer, Image as KonvaImage } from "react-konva";
import { useEffect, useState } from "react";
import useImage from "use-image";

const KonvaBackground = () => {
  const [dimensions, setDimensions] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 1200,
    height: typeof window !== "undefined" ? window.innerHeight : 800,
  });

  const [image] = useImage("/cyber-bg.png");

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
