import React, { useState, useEffect } from "react";

const slides = [
  {
    image:
    "https://www.pinterest.com/pin/85498092902126004/",
    title: "Sustainable Water for Every Community",
    subtitle:
      "Transforming Garissa through clean water, innovation, and community-driven solutions.",
  },
  {
    image:
      "https://th.bing.com/th/id/OIP.ADhBTGmCWHbLkwQhvoj17gHaE8?w=281&h=187&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
    title: "Empowering Local Leadership",
    subtitle:
      "Building strong water governance through training, accountability, and transparency.",
  },
  {
    image:
      "https://www.pinterest.com/pin/66428163249745652/",
    title: "Health Through Clean Water",
    subtitle:
      "Reducing waterborne diseases with hygiene education and safe water access.",
  },
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <div className="relative h-[90vh] w-full overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              current === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0  bg-opacity-50"></div>

            {/* Text */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-4 animate-fadeIn">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl text-gray-200 max-w-3xl animate-fadeInSlow">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* HIGHLIGHTS SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-extrabold text-blue-900 text-center mb-10">
          What We Do
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-white rounded-xl shadow p-8 text-center hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-3">Water Access</h3>
            <p className="text-gray-700">
              We rehabilitate boreholes, install water tanks, and expand community access to
              clean and reliable water sources.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-8 text-center hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-3">Health & Hygiene</h3>
            <p className="text-gray-700">
              Through hygiene campaigns and disease prevention programs, we reduce
              waterborne illnesses across Garissa.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-8 text-center hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-3">Community Empowerment</h3>
            <p className="text-gray-700">
              We train local leaders, youth, and women groups to manage water systems
              sustainably and transparently.
            </p>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}
      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          <div>
            <h3 className="text-5xl font-extrabold">20+</h3>
            <p className="text-lg">Communities Served</p>
          </div>
          <div>
            <h3 className="text-5xl font-extrabold">50+</h3>
            <p className="text-lg">Water Projects Completed</p>
          </div>
          <div>
            <h3 className="text-5xl font-extrabold">10,000+</h3>
            <p className="text-lg">People Impacted</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-blue-900 mb-6">
            Join Us in Building a Water-Secure Garissa
          </h2>
          <p className="text-gray-700 text-lg mb-8">
            Your support helps us rehabilitate boreholes, deliver clean water, and empower
            communities. Together, we can transform lives.
          </p>
          <button className="px-8 py-3 bg-blue-900 text-white rounded-full text-lg font-medium shadow hover:bg-blue-800 transition">
            Support Our Mission
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
