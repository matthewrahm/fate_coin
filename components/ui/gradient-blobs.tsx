"use client";

export function GradientBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Left fog — deep blue */}
      <div
        className="absolute"
        style={{
          width: 700,
          height: "100%",
          top: 0,
          left: "-10%",
          background: "linear-gradient(to right, #081422 0%, transparent 100%)",
          opacity: 0.7,
        }}
      />

      {/* Right fog */}
      <div
        className="absolute"
        style={{
          width: 700,
          height: "100%",
          top: 0,
          right: "-10%",
          background: "linear-gradient(to left, #081422 0%, transparent 100%)",
          opacity: 0.7,
        }}
      />

      {/* Top-left blob — cobalt blue (matching logo sky) */}
      <div
        className="absolute rounded-full"
        style={{
          width: 1000,
          height: 1000,
          top: "-20%",
          left: "-15%",
          background: "radial-gradient(circle, #0d2d6b 0%, transparent 60%)",
          opacity: 0.5,
          filter: "blur(80px)",
        }}
      />

      {/* Top-right blob — lighter blue */}
      <div
        className="absolute rounded-full"
        style={{
          width: 800,
          height: 800,
          top: "-10%",
          right: "-10%",
          background: "radial-gradient(circle, #0a2455 0%, transparent 60%)",
          opacity: 0.4,
          filter: "blur(100px)",
        }}
      />

      {/* Mid-right blob — vivid blue */}
      <div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          top: "35%",
          right: "-15%",
          background: "radial-gradient(circle, #102a5c 0%, transparent 65%)",
          opacity: 0.6,
          filter: "blur(100px)",
        }}
      />

      {/* Bottom-left blob — deep blue */}
      <div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          bottom: "10%",
          left: "-10%",
          background: "radial-gradient(circle, #0c2450 0%, transparent 65%)",
          opacity: 0.5,
          filter: "blur(90px)",
        }}
      />

      {/* Center-bottom fog — subtle blue wash */}
      <div
        className="absolute rounded-full"
        style={{
          width: 1400,
          height: 500,
          bottom: "20%",
          left: "10%",
          background: "radial-gradient(ellipse, #091e42 0%, transparent 70%)",
          opacity: 0.4,
          filter: "blur(120px)",
        }}
      />

      {/* Mid-center subtle accent glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          top: "50%",
          left: "40%",
          background: "radial-gradient(circle, #15366e 0%, transparent 70%)",
          opacity: 0.2,
          filter: "blur(100px)",
        }}
      />
    </div>
  );
}
