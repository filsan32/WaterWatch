import React from "react";

const TheoryOfChange = () => {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-5xl font-extrabold text-blue-900 text-center mb-6 tracking-wide">
          GWMS Theory of Change
        </h2>

        <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12">
          Our Theory of Change outlines how GWMS transforms communities by improving 
          water access, strengthening leadership, promoting sustainability, and 
          building long-term resilience against water scarcity in Garissa County.
        </p>

        {/* 3 Step Row */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          
          <div className="bg-white shadow-lg rounded-2xl p-6 hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-3">1. Inputs</h3>
            <p className="text-gray-600">
              Resources such as funding, technical expertise, community participation, 
              equipment, and government partnerships.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-3">2. Activities</h3>
            <p className="text-gray-600">
              Borehole rehabilitation, pipeline installation, water quality testing, 
              leadership training, and public awareness campaigns.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6 hover:-translate-y-1 transition">
            <h3 className="text-2xl font-bold text-blue-800 mb-3">3. Outputs</h3>
            <p className="text-gray-600">
              Increased functional boreholes, trained water committees, improved 
              community knowledge, and strengthened governance.
            </p>
          </div>
        </div>

        {/* Long-term outcomes */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-10 shadow-xl">
          <h3 className="text-3xl font-bold text-blue-900 mb-4 text-center">
            Long-Term Outcomes
          </h3>

          <ul className="list-disc pl-6 text-gray-700 space-y-4 text-lg">
            <li>Sustainable, community-led management of water resources.</li>
            <li>Reduced waterborne diseases through hygiene and health education.</li>
            <li>Stronger local governance institutions with improved accountability.</li>
            <li>Improved water storage and supply capacity across rural settlements.</li>
            <li>Increased resilience to drought through diversified water solutions.</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default TheoryOfChange;
