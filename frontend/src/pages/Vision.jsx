// import React from "react";

// const Vision = () => {
//   return (
//     <div className="bg-gray-50 py-16 px-6">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Heading */}
//         <h2 className="text-5xl font-extrabold text-blue-900 text-center mb-6 tracking-wide">
//           Our Vision for Garissa
//         </h2>

//         <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
//           GWMS envisions a future where every household in Garissa has consistent and 
//           dignified access to safe, clean water. A future driven by empowered communities, 
//           innovative technologies, accountable leadership, and strong health practices — 
//           ensuring long-term sustainability and resilience against drought and climate change.
//         </p>

//         {/* Vision Pillars */}
//         <div className="grid md:grid-cols-3 gap-10">
          
//           {/* PILLAR 1 */}
//           <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition">
//             <h3 className="text-2xl font-bold text-blue-900 mb-2">Sustainable Access</h3>
//             <p className="text-gray-600">
//               We aim to guarantee uninterrupted access to safe water through the 
//               rehabilitation of boreholes, modern water systems, renewable energy 
//               integration, and strong maintenance frameworks.
//             </p>
//           </div>

//           {/* PILLAR 2 */}
//           <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition">
//             <h3 className="text-2xl font-bold text-blue-900 mb-2">Empowered Communities</h3>
//             <p className="text-gray-600">
//               Communities are at the heart of sustainable water management. GWMS builds 
//               capacity through leadership training, governance strengthening, and 
//               creating localized water management committees.
//             </p>
//           </div>

//           {/* PILLAR 3 */}
//           <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition">
//             <h3 className="text-2xl font-bold text-blue-900 mb-2">Healthy & Resilient Families</h3>
//             <p className="text-gray-600">
//               Clean water is directly linked to improved health outcomes. We promote 
//               hygiene, sanitation, disease prevention, and climate-smart water practices 
//               to reduce illness and strengthen community resilience.
//             </p>
//           </div>

//         </div>

//         {/* Bottom section */}
//         <div className="bg-blue-50 mt-16 p-12 rounded-2xl shadow border border-blue-200">
//           <h3 className="text-3xl font-bold text-blue-900 text-center mb-6">
//             What Our Vision Means for Garissa
//           </h3>

//           <ul className="grid md:grid-cols-2 gap-6 text-lg text-gray-700">
//             <li className="flex items-start gap-3">
//               <span className="text-blue-700 text-xl font-bold mt-1">•</span>
//               Reduced burden on women and children who walk long distances for water.
//             </li>
//             <li className="flex items-start gap-3">
//               <span className="text-blue-700 text-xl font-bold mt-1">•</span>
//               Communities that can independently operate and maintain water systems.
//             </li>
//             <li className="flex items-start gap-3">
//               <span className="text-blue-700 text-xl font-bold mt-1">•</span>
//               Improved school attendance due to better health and water availability.
//             </li>
//             <li className="flex items-start gap-3">
//               <span className="text-blue-700 text-xl font-bold mt-1">•</span>
//               Strengthened economic activities powered by stable water access.
//             </li>
//           </ul>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Vision;


import React from "react";
import { Link } from "react-router-dom";
import { 
  FaHandHoldingWater, 
  FaUsers, 
  FaHeartbeat, 
  FaTint, 
  FaLeaf, 
  FaSchool,
  FaBriefcase,
  FaChild,
  FaHandsHelping
} from "react-icons/fa";

const Vision = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-blue-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Vision Quote from About Page */}
        <div className="bg-blue-100 border-l-8 border-blue-600 p-6 mb-12 rounded-r-2xl shadow-md">
          <div className="flex items-start gap-4">
            <div className="text-5xl text-blue-600">💧</div>
            <div>
              <p className="text-xl italic text-blue-900 font-medium">
                "A future where every resident of Garissa County enjoys equitable access 
                to safe water — driving health, resilience, and prosperity."
              </p>
              <p className="text-sm text-blue-700 mt-2">— GWMS Vision Statement</p>
            </div>
          </div>
        </div>
        
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mb-6 shadow-2xl">
            <FaHandHoldingWater className="text-white text-3xl" />
          </div>
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-blue-800 to-cyan-800 bg-clip-text text-transparent mb-4 tracking-wide">
            Our Vision for Garissa
          </h2>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
            GWMS envisions a future where every household in Garissa has consistent and 
            dignified access to safe, clean water. A future driven by empowered communities, 
            innovative technologies, accountable leadership, and strong health practices — 
            ensuring long-term sustainability and resilience against drought and climate change.
          </p>
        </div>

        {/* Vision Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          
          {/* PILLAR 1 - Sustainable Access */}
          <div className="bg-white shadow-xl rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-5xl text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <FaHandHoldingWater />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">Sustainable Access</h3>
            <p className="text-gray-600 leading-relaxed">
              We aim to guarantee uninterrupted access to safe water through the 
              rehabilitation of boreholes, modern water systems, renewable energy 
              integration, and strong maintenance frameworks.
            </p>
          </div>

          {/* PILLAR 2 - Empowered Communities */}
          <div className="bg-white shadow-xl rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-5xl text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <FaUsers />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">Empowered Communities</h3>
            <p className="text-gray-600 leading-relaxed">
              Communities are at the heart of sustainable water management. GWMS builds 
              capacity through leadership training, governance strengthening, and 
              creating localized water management committees.
            </p>
          </div>

          {/* PILLAR 3 - Healthy & Resilient Families */}
          <div className="bg-white shadow-xl rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="text-5xl text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <FaHeartbeat />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-3">Healthy & Resilient Families</h3>
            <p className="text-gray-600 leading-relaxed">
              Clean water is directly linked to improved health outcomes. We promote 
              hygiene, sanitation, disease prevention, and climate-smart water practices 
              to reduce illness and strengthen community resilience.
            </p>
          </div>

        </div>

        {/* What Our Vision Means for Garissa */}
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 mt-8 p-10 rounded-2xl shadow-xl border border-blue-200">
          <h3 className="text-3xl font-bold text-blue-900 text-center mb-8">
            What Our Vision Means for Garissa
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
              <FaChild className="text-blue-600 text-2xl mt-1" />
              <p className="text-gray-700 text-lg">
                <span className="font-bold text-blue-800">Reduced burden</span> on women and children who walk long distances for water.
              </p>
            </div>
            
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
              <FaHandsHelping className="text-blue-600 text-2xl mt-1" />
              <p className="text-gray-700 text-lg">
                <span className="font-bold text-blue-800">Independent communities</span> that can operate and maintain water systems.
              </p>
            </div>
            
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
              <FaSchool className="text-blue-600 text-2xl mt-1" />
              <p className="text-gray-700 text-lg">
                <span className="font-bold text-blue-800">Improved school attendance</span> due to better health and water availability.
              </p>
            </div>
            
            <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm">
              <FaBriefcase className="text-blue-600 text-2xl mt-1" />
              <p className="text-gray-700 text-lg">
                <span className="font-bold text-blue-800">Strengthened economic activities</span> powered by stable water access.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-10 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">Help Us Achieve This Vision</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Your support brings us closer to a water-secure Garissa. Join us in transforming lives through clean water access.
            </p>
            <Link 
              to="/support" 
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-8 py-3 rounded-full hover:bg-blue-50 hover:scale-105 transition-all shadow-lg"
            >
              <FaHandsHelping />
              Support Our Mission
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Vision;







