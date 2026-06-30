// // src/pages/About.jsx
// import React from "react";
// import { Link } from "react-router-dom";

// const About = () => {
//   return (
//     <div className="bg-gray-50 text-gray-800">
//       {/* Hero Section */}
//       <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
//         <img
//           src="https://www.ecotech-ea.com/wp-content/uploads/2020/06/Garissa-Water-Sanitation-Program-4-1170x556.jpg"
//           alt="Garissa Water Management"
//           className="absolute inset-0 w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-blue-800/60 to-cyan-700/60"></div>
//         <div className="relative z-10 text-center text-white max-w-3xl px-4">
//           <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
//             About Garissa Water Management System
//           </h1>
//           <p className="text-lg md:text-xl text-blue-100">
//             Transforming lives through sustainable water access and innovative
//             community solutions across Garissa County.
//           </p>
//         </div>
//       </section>
//       {/* Who We Are Section */}
//             <section className="bg-white py-20">
//         <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
//           <div data-aos="fade-right" data-aos-duration="1000">
//             <h2 className="text-4xl font-bold text-blue-800 mb-6">
//               Who We Are
//             </h2>
//             <p className="text-gray-700 leading-relaxed mb-4">
//               The <strong>Garissa Water Management System (GWMS)</strong> is a
//               community-based organization committed to solving the critical
//               water crisis affecting Garissa County, Kenya. Our mission is to
//               ensure every household has access to clean, safe, and sustainable
//               water sources.
//             </p>
//             <p className="text-gray-700 leading-relaxed mb-6">
//               We believe that water is life — and by managing it wisely, we
//               empower communities to thrive, support local agriculture, and
//               improve health and livelihoods.
//             </p>
//           </div>
//           <div
//       className="rounded-xl overflow-hidden shadow-xl"
//       data-aos="fade-left"
//       data-aos-duration="1000"
//     >
            // <img
            //   src="data:image/jpeg;base64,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"
            //   alt="Community working together"
            //   className="w-full h-64 md:h-96 object-cover"
            // />
//           </div>
//         </div>
//       </section>
      

//       {/* Mission & Vision Section */}
//       <section className="py-20 bg-gradient-to-r from-blue-50 to-cyan-50">
//         <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
//           <div className="bg-white p-10 rounded-2xl shadow-lg border-l-4 border-blue-600">
//             <h3 className="text-2xl font-bold text-blue-700 mb-4">
//               Our Mission
//             </h3>
//             <p className="text-gray-700 leading-relaxed">
//               To provide reliable and sustainable access to clean water for all
//               communities in Garissa through innovation, empowerment, and
//               collaboration with local and global partners.
//             </p>
//           </div>
//           <div className="bg-white p-10 rounded-2xl shadow-lg border-l-4 border-cyan-600">
//             <h3 className="text-2xl font-bold text-blue-700 mb-4">
//               Our Vision
//             </h3>
//             <p className="text-gray-700 leading-relaxed">
//               A future where every resident of Garissa County enjoys equitable
//               access to safe water — driving health, resilience, and prosperity.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Impact Section */}
//       <section className="max-w-6xl mx-auto px-6 py-20">
//         <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
//           <div className="md:flex">
//             <img
//               src="https://pntvafrica.com/Images/1761918152_Waberi%201.jpg"
//               alt="Water projects in Garissa"
//               className="w-full md:w-1/2 object-cover"
//             />
//             <div className="p-10 md:w-1/2">
//               <h3 className="text-3xl font-bold text-blue-800 mb-6">
//                 Our Impact Since 2019
//               </h3>
//               <ul className="space-y-3 text-lg text-gray-700">
//                 <li>💧 15,000+ people provided with clean water access</li>
//                 <li>🚰 Over 50 successful water projects completed</li>
//                 <li>🏘️ 12 villages reached across Garissa County</li>
//                 <li>🌍 500+ households trained in water conservation</li>
//                 <li>🌱 Empowered youth in local water management roles</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Call to Action */}
//       <section className="bg-blue-700 text-white py-16 text-center">
//         <h2 className="text-4xl font-bold mb-4">
//           Together, We Can Build a Water-Secure Future
//         </h2>
//         <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
//           Join us in transforming lives — every drop counts in shaping a better
//           tomorrow for Garissa County.
//         </p>
//         <Link
//           to="/support"
//           className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-full hover:bg-blue-50 transition"
//         >
//           Get Involved
//         </Link>
//       </section>
//     </div>
//   );
// };

// export default About;



// src/pages/About.jsx
import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import { 
  FaTint, 
  FaUsers, 
  FaHandHoldingHeart, 
  FaCalendarAlt, 
  FaAward, 
  FaChartLine,
  FaTree,
  FaSchool,
  FaHeartbeat,
  FaHandsHelping,
  FaGlobe,
  FaLightbulb
} from "react-icons/fa";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const About = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const coreValues = [
    { icon: <FaHandsHelping />, title: "Community First", description: "We prioritize community needs and involve locals in every decision" },
    { icon: <FaGlobe />, title: "Sustainability", description: "Creating long-term solutions that communities can maintain independently" },
    { icon: <FaLightbulb />, title: "Innovation", description: "Using modern technology and approaches for maximum impact" },
    { icon: <FaHeartbeat />, title: "Transparency", description: "Open and honest about our operations, finances, and impact" }
  ];

  return (
    <div className="bg-gray-50 text-gray-800 overflow-hidden">
      {/* Hero Section with Parallax Effect */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[80vh] flex items-center justify-center overflow-hidden"
      >
        <motion.img
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="https://www.ecotech-ea.com/wp-content/uploads/2020/06/Garissa-Water-Sanitation-Program-4-1170x556.jpg"
          alt="Garissa Water Management"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/70 to-cyan-700/70"></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 text-center text-white max-w-3xl px-4"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-5xl md:text-6xl font-extrabold mb-4"
          >
            About Garissa Water Management System
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-lg md:text-xl text-blue-100"
          >
            Transforming lives through sustainable water access and innovative
            community solutions across Garissa County.
          </motion.p>
        </motion.div>
      </motion.section>

      {/* Who We Are Section with Animation */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-white py-20"
      >
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeInLeft}>
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold text-blue-800 mb-6"
            >
              Who We Are
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-700 leading-relaxed mb-4">
              The <strong className="text-blue-700">Garissa Water Management System (GWMS)</strong> is a
              community-based organization committed to solving the critical
              water crisis affecting Garissa County, Kenya. Our mission is to
              ensure every household has access to clean, safe, and sustainable
              water sources.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-gray-700 leading-relaxed mb-6">
              We believe that water is life — and by managing it wisely, we
              empower communities to thrive, support local agriculture, and
              improve health and livelihoods.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link to="/support" className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105">
                Support Our Cause
                <FaHandHoldingHeart />
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            variants={fadeInRight}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl overflow-hidden shadow-xl"
          >
           <img
              src="data:image/jpeg;base64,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"
              alt="Community working together"
              className="w-full h-64 md:h-96 object-cover"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Core Values Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="py-20 bg-gradient-to-r from-blue-50 to-cyan-50"
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2 
            variants={fadeInUp}
            className="text-4xl font-bold text-center text-blue-900 mb-12"
          >
            Our Core Values
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                variants={scaleUp}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all"
              >
                <div className="text-5xl text-blue-600 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Mission & Vision Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="py-20 bg-white"
      >
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <motion.div 
            variants={fadeInLeft}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 p-10 rounded-2xl shadow-lg border-l-4 border-blue-600 transform transition-all"
          >
            <motion.div 
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="text-5xl text-blue-600 mb-4"
            >
              🎯
            </motion.div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To provide reliable and sustainable access to clean water for all
              communities in Garissa through innovation, empowerment, and
              collaboration with local and global partners.
            </p>
          </motion.div>
          <motion.div 
            variants={fadeInRight}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-10 rounded-2xl shadow-lg border-l-4 border-cyan-600 transform transition-all"
          >
            <motion.div 
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="text-5xl text-cyan-600 mb-4"
            >
              👁️
            </motion.div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-700 leading-relaxed">
              A future where every resident of Garissa County enjoys equitable
              access to safe water — driving health, resilience, and prosperity.
            </p>
          </motion.div>
        </div>
      </motion.section>

    

      {/* Impact Section with Counters */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-6xl mx-auto px-6 py-20"
      >
        <motion.div 
          variants={scaleUp}
          className="bg-white shadow-2xl rounded-2xl overflow-hidden"
        >
          <div className="md:flex">
            <motion.img
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              src="https://pntvafrica.com/Images/1761918152_Waberi%201.jpg"
              alt="Water projects in Garissa"
              className="w-full md:w-1/2 object-cover"
            />
            <div className="p-10 md:w-1/2">
              <h3 className="text-3xl font-bold text-blue-800 mb-6">
                Our Impact Since 2019
              </h3>
              <ul className="space-y-3 text-lg text-gray-700">
                {[
                  "💧 15,000+ people provided with clean water access",
                  "🚰 Over 50 successful water projects completed",
                  "🏘️ 12 villages reached across Garissa County",
                  "🌍 500+ households trained in water conservation",
                  "🌱 Empowered youth in local water management roles"
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-blue-500">✓</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.section>

    

     

      {/* Call to Action */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-blue-700 to-blue-800 text-white py-20 text-center"
      >
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-6"
        >
          <motion.h2 
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold mb-4"
          >
            Together, We Can Build a Water-Secure Future
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-blue-100 mb-8 text-lg"
          >
            Join us in transforming lives — every drop counts in shaping a better
            tomorrow for Garissa County.
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/support"
              className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-full hover:bg-blue-50 transition-all shadow-lg"
            >
              Get Involved Today
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default About;


















// 1) https://www.ecotech-ea.com/wp-content/uploads/2020/06/Garissa-Water-Sanitation-Program-4-1170x556.jpg"
//  2)src="data:image/jpeg;base64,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
// 3)"https://pntvafrica.com/Images/1761918152_Waberi%201.jpg"