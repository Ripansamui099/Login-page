import bgImage from "@/assets/background.png";

const BackgroundGlow = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Background Image */}
      <img
        src={bgImage.src}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Subtle overlay for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, hsl(235 45% 6% / 0.3) 100%)",
        }}
      />
    </div>
  );
};

export default BackgroundGlow;
