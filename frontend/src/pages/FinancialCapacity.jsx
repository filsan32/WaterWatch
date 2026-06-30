// import React from "react";

// const FinancialCapacity = () => {
//   const fundingStats = [
//     {
//       title: "Annual Operational Budget",
//       value: "$150,000",
//       desc: "Allocated toward sustainable water projects, community training, and system maintenance."
//     },
//     {
//       title: "Projects Funded",
//       value: "50+",
//       desc: "Completed boreholes, water tanks, distribution points, and hygiene programs across Garissa."
//     },
//     {
//       title: "Community Trainings",
//       value: "15+",
//       desc: "Leadership, water governance, hygiene, and climate resilience capacity building."
//     },
//   ];

//   const fundingStreams = [
//     "County Government Grants",
//     "NGO Partnerships & Donor Support",
//     "Community-Based Water Access Programs",
//     "Private Sector CSR Investments",
//     "International Development Agencies",
//   ];

//   const financialPrinciples = [
//     "100% transparent reporting and auditing.",
//     "Community-first budgeting and prioritization.",
//     "Cost-effective, long-term sustainable solutions.",
//     "Responsible procurement, avoiding corruption and wastage.",
//     "Continuous monitoring and evaluation of project funds."
//   ];

//   return (
//     <div className="bg-gray-50 py-16 px-6">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Title */}
//         <h2 className="text-5xl font-extrabold text-blue-900 text-center mb-6 tracking-wide">
//           Financial Capacity
//         </h2>

//         <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
//           GWMS is committed to financial transparency, strong governance, and 
//           responsible resource allocation. Our financial model ensures that every 
//           investment contributes directly to sustainable water access, health 
//           improvements, and long-term community resilience.
//         </p>

//         {/* Stats */}
//         <div className="grid md:grid-cols-3 gap-10 mb-16">
//           {fundingStats.map((stat, index) => (
//             <div
//               key={index}
//               className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition"
//             >
//               <h3 className="text-4xl font-extrabold text-blue-900 mb-3">{stat.value}</h3>
//               <p className="text-gray-800 font-semibold mb-2">{stat.title}</p>
//               <p className="text-gray-600 text-sm">{stat.desc}</p>
//             </div>
//           ))}
//         </div>

//         {/* Funding Sources */}
//         <div className="bg-white p-10 rounded-2xl shadow-xl border-l-4 border-blue-600 mb-16">
//           <h3 className="text-3xl font-bold text-blue-900 mb-4">Our Funding Sources</h3>
//           <p className="text-gray-700 mb-6">
//             GWMS secures diversified funding to maintain stability and scale operations. 
//             Our funding streams include:
//           </p>

//           <ul className="list-disc list-inside space-y-3 text-gray-700">
//             {fundingStreams.map((source, index) => (
//               <li key={index} className="leading-relaxed">{source}</li>
//             ))}
//           </ul>
//         </div>

//         {/* Financial Principles */}
//         <div className="bg-blue-50 p-12 rounded-2xl shadow border border-blue-200">
//           <h3 className="text-3xl font-bold text-blue-900 mb-6 text-center">
//             Financial Management Principles
//           </h3>

//           <ul className="grid md:grid-cols-2 gap-6 text-gray-700 text-lg">
//             {financialPrinciples.map((principle, index) => (
//               <li key={index} className="flex items-start gap-3">
//                 <span className="text-blue-700 text-2xl font-bold mt-1">•</span>
//                 {principle}
//               </li>
//             ))}
//           </ul>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default FinancialCapacity;



import React from "react";
import { motion } from "framer-motion";
import { 
  FaDollarSign, 
  FaHandHoldingUsd, 
  FaUsers, 
  FaBuilding, 
  FaHandshake, 
  FaGlobe,
  FaChartLine,
  FaShieldAlt,
  FaEye,
  FaLeaf,
  FaClipboardList,
  FaUniversity,
  FaHeart
} from "react-icons/fa";

const FinancialCapacity = () => {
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

  const fundingStats = [
    {
      title: "Annual Operational Budget",
      value: "$150,000+",
      desc: "Allocated toward sustainable water projects, community training, and system maintenance.",
      icon: <FaDollarSign className="text-4xl" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Projects Funded",
      value: "50+",
      desc: "Completed boreholes, water tanks, distribution points, and hygiene programs across Garissa.",
      icon: <FaHandHoldingUsd className="text-4xl" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Community Trainings",
      value: "15+",
      desc: "Leadership, water governance, hygiene, and climate resilience capacity building.",
      icon: <FaUsers className="text-4xl" />,
      color: "from-purple-500 to-pink-500"
    },
  ];

  const fundingStreams = [
    { name: "County Government Grants", icon: <FaBuilding />, color: "text-blue-600" },
    { name: "NGO Partnerships & Donor Support", icon: <FaHandshake />, color: "text-green-600" },
    { name: "Community-Based Water Access Programs", icon: <FaUsers />, color: "text-purple-600" },
    { name: "Private Sector CSR Investments", icon: <FaBuilding />, color: "text-orange-600" },
    { name: "International Development Agencies", icon: <FaGlobe />, color: "text-cyan-600" },
  ];

  const financialPrinciples = [
    { principle: "100% transparent reporting and auditing", icon: <FaEye /> },
    { principle: "Community-first budgeting and prioritization", icon: <FaHeart /> },
    { principle: "Cost-effective, long-term sustainable solutions", icon: <FaLeaf /> },
    { principle: "Responsible procurement, avoiding corruption and wastage", icon: <FaShieldAlt /> },
    { principle: "Continuous monitoring and evaluation of project funds", icon: <FaClipboardList /> }
  ];

  const allocationBreakdown = [
    { category: "Water Infrastructure", percentage: 70, color: "bg-blue-600" },
    { category: "Community Training", percentage: 15, color: "bg-green-500" },
    { category: "Operations & Maintenance", percentage: 10, color: "bg-purple-500" },
    { category: "Administration", percentage: 5, color: "bg-orange-500" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-b from-gray-50 to-blue-50 py-16 px-6"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mb-6 shadow-2xl">
            <FaDollarSign className="text-white text-3xl" />
          </div>
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-blue-800 to-cyan-800 bg-clip-text text-transparent mb-4 tracking-wide">
            Financial Capacity
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
            GWMS is committed to financial transparency, strong governance, and 
            responsible resource allocation. Our financial model ensures that every 
            investment contributes directly to sustainable water access, health 
            improvements, and long-term community resilience.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {fundingStats.map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className={`bg-gradient-to-r ${stat.color} p-4 text-white`}>
                <div className="flex justify-between items-center">
                  {stat.icon}
                  <span className="text-sm opacity-80">Annual Metric</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-4xl font-extrabold text-blue-900 mb-2">{stat.value}</h3>
                <p className="text-gray-800 font-semibold mb-2">{stat.title}</p>
                <p className="text-gray-600 text-sm">{stat.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* How Funds Are Allocated */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white p-10 rounded-2xl shadow-xl mb-16"
        >
          <h3 className="text-3xl font-bold text-blue-900 mb-6 text-center">
            How Every Dollar is Allocated
          </h3>
          <div className="space-y-6 max-w-2xl mx-auto">
            {allocationBreakdown.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-gray-700 font-medium mb-2">
                  <span>{item.category}</span>
                  <span>{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`${item.color} h-4 rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">
            *85% of funds go directly to programs and community impact
          </p>
        </motion.div>

        {/* Funding Sources */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white p-10 rounded-2xl shadow-xl border-l-4 border-blue-600 mb-16"
        >
          <h3 className="text-3xl font-bold text-blue-900 mb-4">Our Funding Sources</h3>
          <p className="text-gray-700 mb-6">
            GWMS secures diversified funding to maintain stability and scale operations. 
            Our funding streams include:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {fundingStreams.map((source, index) => (
              <motion.div 
                key={index}
                whileHover={{ x: 5 }}
                className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
              >
                <div className={`${source.color} text-xl`}>{source.icon}</div>
                <span className="text-gray-700">{source.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Financial Principles */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-50 to-cyan-50 p-10 rounded-2xl shadow-xl border border-blue-200 mb-16"
        >
          <h3 className="text-3xl font-bold text-blue-900 mb-6 text-center">
            Financial Management Principles
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            {financialPrinciples.map((principle, index) => (
              <motion.div 
                key={index}
                whileHover={{ x: 5 }}
                className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm"
              >
                <div className="text-blue-600 text-xl mt-1">{principle.icon}</div>
                <p className="text-gray-700">{principle.principle}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Transparency Commitment */}
       
      </div>
    </motion.div>
  );
};

export default FinancialCapacity;