"use client";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 px-6 flex items-center justify-center bg-transparent min-h-[55vh]">
      {/* Video background only */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
        style={{
          opacity: 0.85,
          filter: "brightness(0.7) contrast(1.2)",
        }}
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
}
