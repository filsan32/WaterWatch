import React from "react";

const Vision = () => {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-5xl font-extrabold text-blue-900 text-center mb-6 tracking-wide">
          Our Vision for Garissa
        </h2>

        <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
          GWMS envisions a future where every household in Garissa has consistent and 
          dignified access to safe, clean water. A future driven by empowered communities, 
          innovative technologies, accountable leadership, and strong health practices — 
          ensuring long-term sustainability and resilience against drought and climate change.
        </p>

        {/* Vision Pillars */}
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* PILLAR 1 */}
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Sustainable Access</h3>
            <p className="text-gray-600">
              We aim to guarantee uninterrupted access to safe water through the 
              rehabilitation of boreholes, modern water systems, renewable energy 
              integration, and strong maintenance frameworks.
            </p>
          </div>

          {/* PILLAR 2 */}
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Empowered Communities</h3>
            <p className="text-gray-600">
              Communities are at the heart of sustainable water management. GWMS builds 
              capacity through leadership training, governance strengthening, and 
              creating localized water management committees.
            </p>
          </div>

          {/* PILLAR 3 */}
          <div className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-900 mb-2">Healthy & Resilient Families</h3>
            <p className="text-gray-600">
              Clean water is directly linked to improved health outcomes. We promote 
              hygiene, sanitation, disease prevention, and climate-smart water practices 
              to reduce illness and strengthen community resilience.
            </p>
          </div>

        </div>

        {/* Bottom section */}
        <div className="bg-blue-50 mt-16 p-12 rounded-2xl shadow border border-blue-200">
          <h3 className="text-3xl font-bold text-blue-900 text-center mb-6">
            What Our Vision Means for Garissa
          </h3>

          <ul className="grid md:grid-cols-2 gap-6 text-lg text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-blue-700 text-xl font-bold mt-1">•</span>
              Reduced burden on women and children who walk long distances for water.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-700 text-xl font-bold mt-1">•</span>
              Communities that can independently operate and maintain water systems.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-700 text-xl font-bold mt-1">•</span>
              Improved school attendance due to better health and water availability.
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-700 text-xl font-bold mt-1">•</span>
              Strengthened economic activities powered by stable water access.
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Vision;
