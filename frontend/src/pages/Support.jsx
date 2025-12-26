import React from "react";
import { motion } from "framer-motion";
import { FaHandHoldingHeart, FaUsers, FaHandshake } from "react-icons/fa";

const Support = () => {
  const supportOptions = [
    {
      icon: <FaHandHoldingHeart className="text-4xl text-white" />,
      title: "Donate",
      description:
        "Your contribution directly funds water projects that restore hope and dignity to communities across Garissa.",
      impact: "💧 Every $50 gives clean water to 1 person for a month",
      buttonText: "Donate Now",
      gradient: "from-blue-600 to-blue-800",
    },
    {
      icon: <FaUsers className="text-4xl text-white" />,
      title: "Volunteer",
      description:
        "Be part of our growing community of water champions — contribute your time and skills to real projects.",
      impact: "🤝 Join 200+ volunteers making change happen",
      buttonText: "Join as Volunteer",
      gradient: "from-green-600 to-green-800",
    },
    {
      icon: <FaHandshake className="text-4xl text-white" />,
      title: "Partner",
      description:
        "Collaborate with us as a business, NGO, or institution to scale water solutions sustainably.",
      impact: "🌍 12 active partnerships across the Horn of Africa",
      buttonText: "Partner With Us",
      gradient: "from-yellow-500 to-orange-600",
    },
  ];

  const impactStats = [
    { number: "15,000+", label: "People Served" },
    { number: "50+", label: "Water Projects" },
    { number: "12", label: "Communities Reached" },
    { number: "8", label: "Years of Service" },
  ];

  return (
    <div className="bg-gradient-to-b from-blue-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 via-blue-700 to-blue-900 text-white py-24 text-center">
        <motion.h1
          className="text-5xl font-extrabold mb-6 tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Support Clean Water Access
        </motion.h1>
        <motion.p
          className="text-lg max-w-2xl mx-auto text-blue-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Join our mission to empower Garissa communities with sustainable, safe, and reliable water solutions.
        </motion.p>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 -mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {impactStats.map((stat, i) => (
            <motion.div
              key={i}
              className="bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 text-center border border-blue-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3 className="text-3xl font-extrabold text-blue-900">{stat.number}</h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Support Options */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How You Can Help
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Together, we can end water scarcity in Garissa — one project, one
            community, one act of kindness at a time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {supportOptions.map((option, i) => (
            <motion.div
              key={i}
              className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div
                className={`bg-gradient-to-br ${option.gradient} p-8 flex flex-col h-full`}
              >
                <div className="mb-6">{option.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {option.title}
                </h3>
                <p className="text-blue-50 mb-4 flex-grow">{option.description}</p>
                <div className="bg-white/20 rounded-lg p-4 text-white text-sm font-medium mb-6">
                  {option.impact}
                </div>
                <button className="bg-white text-blue-900 font-semibold rounded-lg py-3 hover:bg-blue-50 transition-colors">
                  {option.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Financial Transparency */}
      <div className="bg-white py-20 border-t border-blue-100">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Where Your Support Goes
            </h2>
            <p className="text-gray-600 mb-8">
              Every contribution is used transparently to bring lasting change.
              We ensure the highest standards of accountability in our work.
            </p>
            <div className="space-y-6">
              {[
                { label: "Water Infrastructure", value: 70, color: "bg-blue-600" },
                { label: "Community Training", value: 15, color: "bg-green-500" },
                { label: "Operations", value: 10, color: "bg-purple-500" },
                { label: "Administration", value: 5, color: "bg-yellow-500" },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-gray-700 font-medium">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-3 rounded-full">
                    <div
                      className={`${item.color} h-3 rounded-full`}
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-blue-50 border border-blue-100 rounded-2xl p-8 shadow"
          >
            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              Financial Transparency
            </h3>
            <p className="text-gray-700 mb-6">
              We ensure 85% of every donation directly funds clean water
              initiatives and training programs in Garissa.
            </p>
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                <strong>Annual Reports:</strong> Download our audited financial
                statements and project impact reports to see how every dollar is used.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
        
          
        </div>
  );
};

export default Support;
