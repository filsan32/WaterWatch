import React from "react";

const FinancialCapacity = () => {
  const fundingStats = [
    {
      title: "Annual Operational Budget",
      value: "$150,000",
      desc: "Allocated toward sustainable water projects, community training, and system maintenance."
    },
    {
      title: "Projects Funded",
      value: "50+",
      desc: "Completed boreholes, water tanks, distribution points, and hygiene programs across Garissa."
    },
    {
      title: "Community Trainings",
      value: "15+",
      desc: "Leadership, water governance, hygiene, and climate resilience capacity building."
    },
  ];

  const fundingStreams = [
    "County Government Grants",
    "NGO Partnerships & Donor Support",
    "Community-Based Water Access Programs",
    "Private Sector CSR Investments",
    "International Development Agencies",
  ];

  const financialPrinciples = [
    "100% transparent reporting and auditing.",
    "Community-first budgeting and prioritization.",
    "Cost-effective, long-term sustainable solutions.",
    "Responsible procurement, avoiding corruption and wastage.",
    "Continuous monitoring and evaluation of project funds."
  ];

  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <h2 className="text-5xl font-extrabold text-blue-900 text-center mb-6 tracking-wide">
          Financial Capacity
        </h2>

        <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-12 leading-relaxed">
          GWMS is committed to financial transparency, strong governance, and 
          responsible resource allocation. Our financial model ensures that every 
          investment contributes directly to sustainable water access, health 
          improvements, and long-term community resilience.
        </p>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-10 mb-16">
          {fundingStats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition"
            >
              <h3 className="text-4xl font-extrabold text-blue-900 mb-3">{stat.value}</h3>
              <p className="text-gray-800 font-semibold mb-2">{stat.title}</p>
              <p className="text-gray-600 text-sm">{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Funding Sources */}
        <div className="bg-white p-10 rounded-2xl shadow-xl border-l-4 border-blue-600 mb-16">
          <h3 className="text-3xl font-bold text-blue-900 mb-4">Our Funding Sources</h3>
          <p className="text-gray-700 mb-6">
            GWMS secures diversified funding to maintain stability and scale operations. 
            Our funding streams include:
          </p>

          <ul className="list-disc list-inside space-y-3 text-gray-700">
            {fundingStreams.map((source, index) => (
              <li key={index} className="leading-relaxed">{source}</li>
            ))}
          </ul>
        </div>

        {/* Financial Principles */}
        <div className="bg-blue-50 p-12 rounded-2xl shadow border border-blue-200">
          <h3 className="text-3xl font-bold text-blue-900 mb-6 text-center">
            Financial Management Principles
          </h3>

          <ul className="grid md:grid-cols-2 gap-6 text-gray-700 text-lg">
            {financialPrinciples.map((principle, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-blue-700 text-2xl font-bold mt-1">•</span>
                {principle}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default FinancialCapacity;
