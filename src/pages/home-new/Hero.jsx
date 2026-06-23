import React, { useEffect, useState } from "react";

const Hero = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.pageYOffset);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-[819px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-100 ease-out"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPsuYtn6bwhltlYQcLD9hJ2C596F1DC020kgM8tttKM5_vevnULhoqAR_59Ok1cduukFunkVtIvmB3JzaibDICP6CC2IGqdeZ7exBlbvVw7dR4N9lcq90a7rWi53l0dF2utBdym5VpLi59dK4g-p2_lc5K-cJuI85wym4yr3Orft5EPD49C2OajxJEX2chE3rz2BFuliH6sFfn18NZ-idQ0IkjqIOkSx52Nbq6LwOujwBZ2PiyYFJ3pXZp-PbEQNCrZ-qyZeVBCG8')",
            transform: `scale(1.05) translateY(${offset * 0.2}px)`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-[1280px] mx-auto px-12 w-full">
        <div className="max-w-2xl text-white">
          <span className="text-primary-fixed font-medium tracking-widest uppercase mb-4 block">
            New Collection 2024
          </span>
          <h1 className="text-6xl font-bold mb-6 leading-[1.1]">
            Elevate Your Everyday Essentials
          </h1>
          <p className="text-lg mb-8 opacity-90">
            Discover a curated selection of premium goods designed for the
            modern lifestyle.
          </p>
          <div className="flex gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:shadow-lg transition-all active:scale-95">
              Explore Collections
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all active:scale-95">
              View Trends
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
