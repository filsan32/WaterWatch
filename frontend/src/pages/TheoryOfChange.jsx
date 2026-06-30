// import React from "react";

// const TheoryOfChange = () => {
//   return (
//     <div className="bg-gray-50 py-16 px-6">
//       <div className="max-w-6xl mx-auto">
        
//         <h2 className="text-5xl font-extrabold text-blue-900 text-center mb-6 tracking-wide">
//           GWMS Theory of Change
//         </h2>

//         <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12">
//           Our Theory of Change outlines how GWMS transforms communities by improving 
//           water access, strengthening leadership, promoting sustainability, and 
//           building long-term resilience against water scarcity in Garissa County.
//         </p>

//         {/* 3 Step Row */}
//         <div className="grid md:grid-cols-3 gap-8 mb-12">
          
//           <div className="bg-white shadow-lg rounded-2xl p-6 hover:-translate-y-1 transition">
//             <h3 className="text-2xl font-bold text-blue-800 mb-3">1. Inputs</h3>
//             <p className="text-gray-600">
//               Resources such as funding, technical expertise, community participation, 
//               equipment, and government partnerships.
//             </p>
//           </div>

//           <div className="bg-white shadow-lg rounded-2xl p-6 hover:-translate-y-1 transition">
//             <h3 className="text-2xl font-bold text-blue-800 mb-3">2. Activities</h3>
//             <p className="text-gray-600">
//               Borehole rehabilitation, pipeline installation, water quality testing, 
//               leadership training, and public awareness campaigns.
//             </p>
//           </div>

//           <div className="bg-white shadow-lg rounded-2xl p-6 hover:-translate-y-1 transition">
//             <h3 className="text-2xl font-bold text-blue-800 mb-3">3. Outputs</h3>
//             <p className="text-gray-600">
//               Increased functional boreholes, trained water committees, improved 
//               community knowledge, and strengthened governance.
//             </p>
//           </div>
//         </div>

//         {/* Long-term outcomes */}
//         <div className="bg-blue-50 border border-blue-200 rounded-2xl p-10 shadow-xl">
//           <h3 className="text-3xl font-bold text-blue-900 mb-4 text-center">
//             Long-Term Outcomes
//           </h3>

//           <ul className="list-disc pl-6 text-gray-700 space-y-4 text-lg">
//             <li>Sustainable, community-led management of water resources.</li>
//             <li>Reduced waterborne diseases through hygiene and health education.</li>
//             <li>Stronger local governance institutions with improved accountability.</li>
//             <li>Improved water storage and supply capacity across rural settlements.</li>
//             <li>Increased resilience to drought through diversified water solutions.</li>
//           </ul>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default TheoryOfChange;



import React from "react";
import { motion } from "framer-motion";
import { 
  FaHandHoldingHeart, 
  FaTools, 
  FaChartLine, 
  FaBullseye, 
  FaTint, 
  FaUsers, 
  FaHeartbeat,
  FaLeaf,
  FaHandshake
} from "react-icons/fa";

const TheoryOfChange = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-blue-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mb-6 shadow-2xl">
            <FaBullseye className="text-white text-3xl" />
          </div>
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-blue-800 to-cyan-800 bg-clip-text text-transparent mb-4 tracking-wide">
            GWMS Theory of Change
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
            Our Theory of Change outlines how GWMS transforms communities by improving 
            water access, strengthening leadership, promoting sustainability, and 
            building long-term resilience against water scarcity in Garissa County.
          </p>
        </motion.div>

        {/* Flow Diagram - Visual Connection */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex justify-between items-center mb-8 px-8"
        >
          <div className="text-center flex-1">
            <div className="text-blue-600 font-bold">INPUTS</div>
            <div className="text-xs text-gray-500">↓</div>
          </div>
          <div className="text-2xl text-blue-400">→</div>
          <div className="text-center flex-1">
            <div className="text-blue-600 font-bold">ACTIVITIES</div>
            <div className="text-xs text-gray-500">↓</div>
          </div>
          <div className="text-2xl text-blue-400">→</div>
          <div className="text-center flex-1">
            <div className="text-blue-600 font-bold">OUTPUTS</div>
            <div className="text-xs text-gray-500">↓</div>
          </div>
          <div className="text-2xl text-blue-400">→</div>
          <div className="text-center flex-1">
            <div className="text-blue-600 font-bold">OUTCOMES</div>
            <div className="text-xs text-gray-500">↓</div>
          </div>
          <div className="text-2xl text-blue-400">→</div>
          <div className="text-center flex-1">
            <div className="text-blue-800 font-bold text-lg">IMPACT</div>
          </div>
        </motion.div>

        {/* 5 Step Row (Inputs → Activities → Outputs → Outcomes → Impact) */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-5 gap-4 mb-12"
        >
          {/* Inputs */}
          <motion.div variants={fadeInUp} className="bg-white shadow-lg rounded-2xl p-5 hover:-translate-y-2 transition-all duration-300 border-t-4 border-blue-500">
            <div className="text-4xl text-blue-600 mb-3">
              <FaHandHoldingHeart />
            </div>
            <h3 className="text-xl font-bold text-blue-800 mb-2">1. Inputs</h3>
            <p className="text-gray-600 text-sm">
              Funding, technical expertise, community participation, equipment, and government partnerships.
            </p>
          </motion.div>

          <div className="hidden md:flex items-center justify-center">
            <div className="text-2xl text-blue-400">→</div>
          </div>

          {/* Activities */}
          <motion.div variants={fadeInUp} className="bg-white shadow-lg rounded-2xl p-5 hover:-translate-y-2 transition-all duration-300 border-t-4 border-green-500">
            <div className="text-4xl text-green-600 mb-3">
              <FaTools />
            </div>
            <h3 className="text-xl font-bold text-blue-800 mb-2">2. Activities</h3>
            <p className="text-gray-600 text-sm">
              Borehole rehabilitation, pipeline installation, water quality testing, leadership training, and awareness campaigns.
            </p>
          </motion.div>

          <div className="hidden md:flex items-center justify-center">
            <div className="text-2xl text-blue-400">→</div>
          </div>

          {/* Outputs */}
          <motion.div variants={fadeInUp} className="bg-white shadow-lg rounded-2xl p-5 hover:-translate-y-2 transition-all duration-300 border-t-4 border-purple-500">
            <div className="text-4xl text-purple-600 mb-3">
              <FaChartLine />
            </div>
            <h3 className="text-xl font-bold text-blue-800 mb-2">3. Outputs</h3>
            <p className="text-gray-600 text-sm">
              Increased functional boreholes, trained water committees, improved community knowledge, and strengthened governance.
            </p>
          </motion.div>

          <div className="hidden md:flex items-center justify-center">
            <div className="text-2xl text-blue-400">→</div>
          </div>

          {/* Outcomes */}
          <motion.div variants={fadeInUp} className="bg-white shadow-lg rounded-2xl p-5 hover:-translate-y-2 transition-all duration-300 border-t-4 border-orange-500">
            <div className="text-4xl text-orange-600 mb-3">
              <FaHeartbeat />
            </div>
            <h3 className="text-xl font-bold text-blue-800 mb-2">4. Outcomes</h3>
            <p className="text-gray-600 text-sm">
              Reduced waterborne diseases, stronger local governance, improved water storage, and drought resilience.
            </p>
          </motion.div>

          <div className="hidden md:flex items-center justify-center">
            <div className="text-2xl text-blue-400">→</div>
          </div>

          {/* Impact */}
          <motion.div variants={fadeInUp} className="bg-gradient-to-br from-blue-600 to-cyan-600 shadow-lg rounded-2xl p-5 hover:-translate-y-2 transition-all duration-300 text-white">
            <div className="text-4xl text-white mb-3">
              <FaBullseye />
            </div>
            <h3 className="text-xl font-bold mb-2">5. Impact</h3>
            <p className="text-blue-100 text-sm">
              Sustainable, healthy, and resilient communities with universal access to clean water in Garissa County.
            </p>
          </motion.div>
        </motion.div>

        {/* Detailed Long-Term Outcomes */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white border border-blue-200 rounded-2xl p-10 shadow-xl mb-12"
        >
          <h3 className="text-3xl font-bold text-blue-900 mb-6 text-center">
            Long-Term Outcomes
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Sustainable, community-led management of water resources",
              "Reduced waterborne diseases through hygiene and health education",
              "Stronger local governance institutions with improved accountability",
              "Improved water storage and supply capacity across rural settlements",
              "Increased resilience to drought through diversified water solutions",
              "Economic empowerment through reduced time spent collecting water"
            ].map((outcome, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="text-green-500 text-xl mt-1">✓</div>
                <p className="text-gray-700 text-lg">{outcome}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* How We Measure Success */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">
            How We Measure Success
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl text-blue-600 mb-2">📊</div>
              <h4 className="font-bold text-blue-800 mb-2">Water Access</h4>
              <p className="text-gray-600 text-sm">Number of people with clean water access within 500m</p>
            </div>
            <div className="text-center">
              <div className="text-3xl text-blue-600 mb-2">🏥</div>
              <h4 className="font-bold text-blue-800 mb-2">Health Impact</h4>
              <p className="text-gray-600 text-sm">Reduction in waterborne disease cases reported</p>
            </div>
            <div className="text-center">
              <div className="text-3xl text-blue-600 mb-2">👥</div>
              <h4 className="font-bold text-blue-800 mb-2">Community Capacity</h4>
              <p className="text-gray-600 text-sm">Number of trained water committees actively managing systems</p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default TheoryOfChange;