import React, { useState, useEffect } from "react";

const slides = [
  { image: "https://www.pinterest.com/pin/85498092902126004/", caption: "Ensuring Clean Water for Garissa Communities" },
  { image: "https://images.unsplash.com/photo-1580906850901-84f2f6f746a3", caption: "Empowering Local Water Management" },
  { image: "https://images.unsplash.com/photo-1581579181806-f9d04a54e2f4", caption: "Building Sustainable Water Infrastructure" },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000); // change every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.caption}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-4xl md:text-5xl text-white font-bold text-center px-4">
              {slide.caption}
            </h2>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroSlider;
