import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Add this import!

const slides = [
  {
    image:
      "/image/png/image.png",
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
      "/image/image.png",
    title: "Health Through Clean Water",
    subtitle:
      "Reducing waterborne diseases with hygiene education and safe water access.",
  },
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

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

      {/* WHAT WE DO SECTION */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-6 py-16"
      >
        <motion.h2 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-blue-900 text-center mb-10"
        >
          What We Do
        </motion.h2>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-10"
        >
          <motion.div 
            variants={fadeInUp}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white rounded-xl shadow p-8 text-center hover:shadow-xl transition"
          >
            <motion.h3 
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="text-2xl font-bold text-blue-800 mb-3"
            >
              Water Access
            </motion.h3>
            <p className="text-gray-700">
              We rehabilitate boreholes, install water tanks, and expand community access to
              clean and reliable water sources.
            </p>
          </motion.div>

          <motion.div 
            variants={fadeInUp}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white rounded-xl shadow p-8 text-center hover:shadow-xl transition"
          >
            <motion.h3 
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.3 }}
              className="text-2xl font-bold text-blue-800 mb-3"
            >
              Health & Hygiene
            </motion.h3>
            <p className="text-gray-700">
              Through hygiene campaigns and disease prevention programs, we reduce
              waterborne illnesses across Garissa.
            </p>
          </motion.div>

          <motion.div 
            variants={fadeInUp}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white rounded-xl shadow p-8 text-center hover:shadow-xl transition"
          >
            <motion.h3 
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="text-2xl font-bold text-blue-800 mb-3"
            >
              Community Empowerment
            </motion.h3>
            <p className="text-gray-700">
              We train local leaders, youth, and women groups to manage water systems
              sustainably and transparently.
            </p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* IMPACT SECTION */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="bg-blue-900 text-white py-16"
      >
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center"
        >
          <motion.div 
            variants={fadeInUp}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl font-extrabold"
            >
              20+
            </motion.h3>
            <p className="text-lg">Communities Served</p>
          </motion.div>
          <motion.div 
            variants={fadeInUp}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-5xl font-extrabold"
            >
              50+
            </motion.h3>
            <p className="text-lg">Water Projects Completed</p>
          </motion.div>
          <motion.div 
            variants={fadeInUp}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-5xl font-extrabold"
            >
              10,000+
            </motion.h3>
            <p className="text-lg">People Impacted</p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* CALL TO ACTION */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-gray-50"
      >
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto text-center px-6"
        >
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-blue-900 mb-6"
          >
            Join Us in Building a Water-Secure Garissa
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-700 text-lg mb-8"
          >
            Your support helps us rehabilitate boreholes, deliver clean water, and empower
            communities. Together, we can transform lives.
          </motion.p>
          {/* Fixed button with Link */}
          <Link to="/support">
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#1e3a8a" }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="px-8 py-3 bg-blue-900 text-white rounded-full text-lg font-medium shadow hover:bg-blue-800 transition"
            >
              Support Our Mission
            </motion.button>
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default Home;









// const slides = [
//   {
//     image:
//       "/image/png/image.png",
//     title: "Sustainable Water for Every Community",
//     subtitle:
//       "Transforming Garissa through clean water, innovation, and community-driven solutions.",
//   },
//   {
//     image:
//       "https://th.bing.com/th/id/OIP.ADhBTGmCWHbLkwQhvoj17gHaE8?w=281&h=187&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
//     title: "Empowering Local Leadership",
//     subtitle:
//       "Building strong water governance through training, accountability, and transparency.",
//   },
//   {
//     image:
//       "/image/image.png",
//     title: "Health Through Clean Water",
//     subtitle:
//       "Reducing waterborne diseases with hygiene education and safe water access.",
//   },
// ];