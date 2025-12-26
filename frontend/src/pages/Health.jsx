// import React from "react";

// const healthPrograms = [
//   {
//     title: "Clean Water Awareness",
//     description: "Educating communities on the importance of safe drinking water and hygiene practices.",
    // image: "https://images.unsplash.com/photo-1581579181806-f9d04a54e2f4"
//   },
//   {
//     title: "Disease Prevention",
//     description: "Programs targeting waterborne diseases like cholera and typhoid through training and sanitation.",
    // image: "https://images.unsplash.com/photo-1581092580493-4c8c0c0a7a24"
//   },
//   {
//     title: "Hygiene Campaigns",
//     description: "Community campaigns promoting handwashing, sanitation, and water safety.",
    // image: "https://images.unsplash.com/photo-1591012911207-4e7987d63b36"
//   },
// ];

// const Health = () => {
//   return (
//     <div className="max-w-7xl mx-auto py-12 px-4">
//       <h2 className="text-4xl font-bold text-blue-900 mb-8 text-center">Health Initiatives</h2>
//       <div className="grid md:grid-cols-3 gap-6">
//         {healthPrograms.map((program, index) => (
//           <div key={index} className="bg-white shadow rounded overflow-hidden hover:shadow-lg transition">
//             <img src={program.image} alt={program.title} className="h-60 w-full object-cover"/>
//             <div className="p-4">
//               <h3 className="text-xl font-bold mb-2">{program.title}</h3>
//               <p className="text-gray-700">{program.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Health;


import React from "react";

const healthPrograms = [
  {
    title: "Clean Water Awareness",
    description:
      "We educate households on safe water practices, the importance of boiling or treating water, and preventing contamination at home and at community water points.",
    outcomes: [
      "Improved household water safety",
      "Reduced water contamination incidents",
      "Increased knowledge on safe water handling"
    ],
    image:
        "https://www.wvi.org/sites/default/files/2022-03/D200-0913-105.jpg"
  },
  {
    title: "Disease Prevention Campaigns",
    description:
      "Focused programs targeting cholera, typhoid, and other waterborne illnesses, combining training, prevention kits, and medical awareness.",
    outcomes: [
      "Lower rates of waterborne diseases",
      "Increased access to prevention resources",
      "Improved emergency community response"
    ],
    image:
      "https://www.afro.who.int/sites/default/files/2021-05/Dr%20Colonel%20Francis%20Kuria%2C%20MOH%2C%20vacinates%20a%20child%20at%20the%20national%20polio%20launch%20in%20Garissa%20.jpg"
  },
  {
    title: "Hygiene & Sanitation Training",
    description:
      "We run hygiene campaigns teaching handwashing, household sanitation, proper waste disposal, and school-friendly hygiene activities for students.",
    outcomes: [
      "Improved hygiene behavior",
      "Reduced disease spread in schools",
      "Cleaner community environments"
    ],
    image:
      "https://aspm.co.ke/wp-content/uploads/2022/03/Cover-Photo-2019-WASH-Result-Report-1.jpg"
  },
];

const Health = () => {
  return (
    <div className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h2 className="text-5xl font-extrabold text-blue-900 mb-10 text-center tracking-wide">
          Health Initiatives
        </h2>

        <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto mb-16 leading-relaxed">
          Our health programs strengthen communities by reducing waterborne 
          diseases, promoting hygiene, and improving overall wellbeing. 
          GWMS combines education, field outreach, and practical interventions 
          to create lasting change.
        </p>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {healthPrograms.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition transform"
            >
              <img
                src={program.image}
                alt={program.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-900 mb-3">
                  {program.title}
                </h3>

                <p className="text-gray-700 mb-4">{program.description}</p>

                <h4 className="font-semibold text-gray-800 mb-2">Key Outcomes:</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {program.outcomes.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Section */}
        <div className="mt-20 bg-blue-50 p-10 rounded-2xl shadow border border-blue-200">
          <h3 className="text-3xl font-bold text-blue-900 mb-4 text-center">
            Why Health Matters
          </h3>

          <p className="text-gray-700 text-lg max-w-4xl mx-auto text-center leading-relaxed mb-6">
            Access to clean water alone is not enough. GWMS integrates health education, 
            sanitation training, and disease prevention to ensure communities can live 
            healthier, stronger, and more resilient lives.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition text-center">
              <h4 className="text-xl font-bold text-blue-900 mb-2">
                40%+
              </h4>
              <p className="text-gray-700 text-sm">
                Reduction in waterborne diseases after hygiene campaigns.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition text-center">
              <h4 className="text-xl font-bold text-blue-900 mb-2">
                10,000+
              </h4>
              <p className="text-gray-700 text-sm">
                Community members reached directly through health outreach.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition text-center">
              <h4 className="text-xl font-bold text-blue-900 mb-2">
                65+
              </h4>
              <p className="text-gray-700 text-sm">
                Schools participating in sanitation & handwashing programs.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Health;
