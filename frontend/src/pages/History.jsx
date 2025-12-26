import React from "react";
import { FaWater, FaHandHoldingWater, FaUsers, FaHeart, FaChartLine } from "react-icons/fa";

const History = () => {
  const milestones = [
    {
      year: "2015",
      title: "Foundation",
      description: "GWMS formed to address critical water shortages in Garissa County",
      icon: <FaWater className="text-3xl" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      year: "2016",
      title: "First Projects",
      description: "First boreholes rehabilitated in rural communities, bringing clean water to thousands",
      icon: <FaHandHoldingWater className="text-3xl" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      year: "2018",
      title: "Health Initiatives",
      description: "Health awareness campaigns launched to reduce water-borne diseases across communities",
      icon: <FaHeart className="text-3xl" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      year: "2020",
      title: "Capacity Building",
      description: "Leadership and financial management programs started for sustainable water management",
      icon: <FaUsers className="text-3xl" />,
      color: "from-orange-500 to-red-500"
    },
    {
      year: "2023",
      title: "Expansion & Impact",
      description: "Over 50 water points successfully maintained with active community participation",
      icon: <FaChartLine className="text-3xl" />,
      color: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full mb-6 shadow-2xl">
            <FaWater className="text-white text-3xl" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-800 to-cyan-800 bg-clip-text text-transparent mb-4">
            Our Journey
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From a humble beginning to a transformative force in water management across Garissa County
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 mb-16 border border-white/20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                A Legacy of Water Access
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                GWMS started in 2015 when local leaders and NGOs identified the urgent need for water access solutions in Garissa. 
                Recurrent droughts and aging infrastructure had left many communities without clean water, causing severe health 
                and social challenges.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, we stand as a testament to community resilience and sustainable development, 
                transforming lives through access to clean, reliable water sources.
              </p>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa1l84OSepMelXHHYfiagAlpS2MD-5LwrBT5ZI0IhYGtYMZgUdZiLnMtxxK0z7Pt5rOFA&usqp=CAU"
                  alt="Community water project in Garissa"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">8+</div>
                  <div className="text-sm">Years of Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-200 via-cyan-300 to-blue-200 rounded-full shadow-inner"></div>

          {/* Milestones */}
          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Year + Icon */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 z-20 flex flex-col items-center">
                  <div className={`w-20 h-20 bg-gradient-to-r ${milestone.color} rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white`}>
                    <div className="text-white">
                      {milestone.icon}
                    </div>
                  </div>
                  <span className="mt-3 px-4 py-2 bg-white rounded-full text-lg font-bold text-gray-800 shadow-lg border">
                    {milestone.year}
                  </span>
                </div>

                {/* Content Card */}
                <div className={`ml-24 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                }`}>
                  <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/20 hover:-translate-y-2">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {milestone.description}
                    </p>
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                      <div className={`w-3 h-3 bg-gradient-to-r ${milestone.color} rounded-full mr-2`}></div>
                      Milestone Achieved
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="mt-24 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white shadow-2xl">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Our Impact Over the Years</h3>
            <p className="text-blue-100 text-xl">
              Transforming communities through sustainable water solutions since 2015
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">50+</div>
              <div className="text-blue-200">Water Points</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">15K+</div>
              <div className="text-blue-200">People Served</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">12</div>
              <div className="text-blue-200">Communities</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold mb-2 group-hover:scale-110 transition-transform">8+</div>
              <div className="text-blue-200">Years Strong</div>
            </div>
          </div>
        </div>

      
            
             
            </div>
          </div>
        
      
    
  );
};

export default History;