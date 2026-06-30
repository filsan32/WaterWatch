// import React from "react";
// import { motion } from "framer-motion";
// import { FaHandHoldingHeart, FaUsers, FaHandshake } from "react-icons/fa";

// const Support = () => {
//   const supportOptions = [
//     {
//       icon: <FaHandHoldingHeart className="text-4xl text-white" />,
//       title: "Donate",
//       description:
//         "Your contribution directly funds water projects that restore hope and dignity to communities across Garissa.",
//       impact: "💧 Every $50 gives clean water to 1 person for a month",
//       buttonText: "Donate Now",
//       gradient: "from-blue-600 to-blue-800",
//     },
//     {
//       icon: <FaUsers className="text-4xl text-white" />,
//       title: "Volunteer",
//       description:
//         "Be part of our growing community of water champions — contribute your time and skills to real projects.",
//       impact: "🤝 Join 200+ volunteers making change happen",
//       buttonText: "Join as Volunteer",
//       gradient: "from-green-600 to-green-800",
//     },
//     {
//       icon: <FaHandshake className="text-4xl text-white" />,
//       title: "Partner",
//       description:
//         "Collaborate with us as a business, NGO, or institution to scale water solutions sustainably.",
//       impact: "🌍 12 active partnerships across the Horn of Africa",
//       buttonText: "Partner With Us",
//       gradient: "from-yellow-500 to-orange-600",
//     },
//   ];

//   const impactStats = [
//     { number: "15,000+", label: "People Served" },
//     { number: "50+", label: "Water Projects" },
//     { number: "12", label: "Communities Reached" },
//     { number: "8", label: "Years of Service" },
//   ];

//   return (
//     <div className="bg-gradient-to-b from-blue-50 via-white to-blue-50">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-blue-800 via-blue-700 to-blue-900 text-white py-24 text-center">
//         <motion.h1
//           className="text-5xl font-extrabold mb-6 tracking-tight"
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           Support Clean Water Access
//         </motion.h1>
//         <motion.p
//           className="text-lg max-w-2xl mx-auto text-blue-100"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.4, duration: 0.8 }}
//         >
//           Join our mission to empower Garissa communities with sustainable, safe, and reliable water solutions.
//         </motion.p>
//       </div>

//       {/* Stats */}
//       <div className="max-w-6xl mx-auto px-4 -mt-10">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//           {impactStats.map((stat, i) => (
//             <motion.div
//               key={i}
//               className="bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 text-center border border-blue-100"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.2 }}
//             >
//               <h3 className="text-3xl font-extrabold text-blue-900">{stat.number}</h3>
//               <p className="text-gray-600 font-medium">{stat.label}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Support Options */}
//       <div className="max-w-7xl mx-auto px-6 py-24">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-gray-900 mb-4">
//             How You Can Help
//           </h2>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Together, we can end water scarcity in Garissa — one project, one
//             community, one act of kindness at a time.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-3 gap-10">
//           {supportOptions.map((option, i) => (
//             <motion.div
//               key={i}
//               className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition duration-500"
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.2 }}
//             >
//               <div
//                 className={`bg-gradient-to-br ${option.gradient} p-8 flex flex-col h-full`}
//               >
//                 <div className="mb-6">{option.icon}</div>
//                 <h3 className="text-2xl font-bold text-white mb-3">
//                   {option.title}
//                 </h3>
//                 <p className="text-blue-50 mb-4 flex-grow">{option.description}</p>
//                 <div className="bg-white/20 rounded-lg p-4 text-white text-sm font-medium mb-6">
//                   {option.impact}
//                 </div>
//                 <button className="bg-white text-blue-900 font-semibold rounded-lg py-3 hover:bg-blue-50 transition-colors">
//                   {option.buttonText}
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Financial Transparency */}
//       <div className="bg-white py-20 border-t border-blue-100">
//         <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
//           <motion.div
//             initial={{ x: -30, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//           >
//             <h2 className="text-4xl font-bold text-gray-900 mb-6">
//               Where Your Support Goes
//             </h2>
//             <p className="text-gray-600 mb-8">
//               Every contribution is used transparently to bring lasting change.
//               We ensure the highest standards of accountability in our work.
//             </p>
//             <div className="space-y-6">
//               {[
//                 { label: "Water Infrastructure", value: 70, color: "bg-blue-600" },
//                 { label: "Community Training", value: 15, color: "bg-green-500" },
//                 { label: "Operations", value: 10, color: "bg-purple-500" },
//                 { label: "Administration", value: 5, color: "bg-yellow-500" },
//               ].map((item, i) => (
//                 <div key={i}>
//                   <div className="flex justify-between text-gray-700 font-medium">
//                     <span>{item.label}</span>
//                     <span>{item.value}%</span>
//                   </div>
//                   <div className="w-full bg-gray-200 h-3 rounded-full">
//                     <div
//                       className={`${item.color} h-3 rounded-full`}
//                       style={{ width: `${item.value}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ x: 30, opacity: 0 }}
//             whileInView={{ x: 0, opacity: 1 }}
//             transition={{ duration: 0.6 }}
//             className="bg-blue-50 border border-blue-100 rounded-2xl p-8 shadow"
//           >
//             <h3 className="text-2xl font-bold text-blue-900 mb-4">
//               Financial Transparency
//             </h3>
//             <p className="text-gray-700 mb-6">
//               We ensure 85% of every donation directly funds clean water
//               initiatives and training programs in Garissa.
//             </p>
//             <div className="bg-white p-4 rounded-lg border border-blue-200">
//               <p className="text-sm text-blue-800">
//                 <strong>Annual Reports:</strong> Download our audited financial
//                 statements and project impact reports to see how every dollar is used.
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* CTA */}
        
          
//         </div>
//   );
// };

// export default Support;

// src/pages/Support.jsx
// src/pages/Support.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaHandHoldingHeart, FaUsers, FaHandshake, FaDonate } from "react-icons/fa";
import toast from "react-hot-toast";

const Support = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [donationAmount, setDonationAmount] = useState("");
  const [donationMessage, setDonationMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    organization: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const supportOptions = [
    {
      icon: <FaHandHoldingHeart className="text-4xl text-white" />,
      title: "Donate",
      description:
        "Your contribution directly funds water projects that restore hope and dignity to communities across Garissa.",
      impact: "💧 Every $50 gives clean water to 1 person for a month",
      buttonText: "Make a Donation Pledge",
      gradient: "from-blue-600 to-blue-800",
      action: "donate",
    },
    {
      icon: <FaUsers className="text-4xl text-white" />,
      title: "Volunteer",
      description:
        "Be part of our growing community of water champions — contribute your time and skills to real projects.",
      impact: "🤝 Join 200+ volunteers making change happen",
      buttonText: "Join as Volunteer",
      gradient: "from-green-600 to-green-800",
      action: "volunteer",
    },
    {
      icon: <FaHandshake className="text-4xl text-white" />,
      title: "Partner",
      description:
        "Collaborate with us as a business, NGO, or institution to scale water solutions sustainably.",
      impact: "🌍 12 active partnerships across the Horn of Africa",
      buttonText: "Partner With Us",
      gradient: "from-yellow-500 to-orange-600",
      action: "partner",
    },
  ];

  const impactStats = [
    { number: "15,000+", label: "People Served" },
    { number: "50+", label: "Water Projects" },
    { number: "12", label: "Communities Reached" },
    { number: "8", label: "Years of Service" },
  ];

  const donationAmounts = [10, 25, 50, 100, 250, 500];

  const handleButtonClick = (option) => {
    if (option.action === "donate") {
      setSelectedOption(option);
      setShowDonationModal(true);
    } else {
      setSelectedOption(option);
      setShowModal(true);
    }
  };

  const handleDonationSubmit = (e) => {
    e.preventDefault();
    
    if (!donationAmount || donationAmount <= 0) {
      toast.error("Please enter a valid donation amount");
      return;
    }

    if (!formData.name || !formData.email) {
      toast.error("Please enter your name and email");
      return;
    }

    setIsSubmitting(true);

    // Save donation pledge to localStorage
    const donations = JSON.parse(localStorage.getItem('donations') || '[]');
    const newDonation = {
      id: Date.now(),
      amount: donationAmount,
      message: donationMessage,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: new Date().toISOString(),
      status: 'pledged'
    };
    donations.push(newDonation);
    localStorage.setItem('donations', JSON.stringify(donations));

    // Also save to support submissions
    const submissions = JSON.parse(localStorage.getItem('supportSubmissions') || '[]');
    submissions.push({
      id: Date.now(),
      type: 'donation',
      amount: donationAmount,
      ...formData,
      message: donationMessage,
      submittedAt: new Date().toISOString(),
      status: 'pledged'
    });
    localStorage.setItem('supportSubmissions', JSON.stringify(submissions));

    setTimeout(() => {
      toast.success(`Thank you for your donation pledge of $${donationAmount}! Our team will contact you shortly to complete the donation process.`);
      setShowDonationModal(false);
      setDonationAmount("");
      setDonationMessage("");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        organization: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save to localStorage
    const submissions = JSON.parse(localStorage.getItem('supportSubmissions') || '[]');
    const newSubmission = {
      id: Date.now(),
      type: selectedOption?.action,
      ...formData,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    };
    submissions.push(newSubmission);
    localStorage.setItem('supportSubmissions', JSON.stringify(submissions));

    setTimeout(() => {
      toast.success(`Thank you for your interest in ${selectedOption?.title}! We will contact you within 24-48 hours.`);
      setShowModal(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        organization: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDownloadReport = () => {
    const reportContent = `Garissa Water Management System - Annual Report 2024

Impact Summary:
- People Served: 15,000+
- Water Projects: 50+
- Communities Reached: 12
- Years of Service: 8

Financial Transparency:
- Water Infrastructure: 70%
- Community Training: 15%
- Operations: 10%
- Administration: 5%

Thank you for your support!`;
    
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'annual-report-2024.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Report downloaded!");
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 via-white to-blue-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 via-blue-700 to-blue-900 text-white py-24 text-center">
        <motion.h1
          className="text-5xl font-extrabold mb-6 tracking-tight px-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Support Clean Water Access
        </motion.h1>
        <motion.p
          className="text-lg max-w-2xl mx-auto text-blue-100 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Join our mission to empower Garissa communities with sustainable, safe, and reliable water solutions.
        </motion.p>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 -mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {impactStats.map((stat, i) => (
            <motion.div
              key={i}
              className="bg-white/80 backdrop-blur-md rounded-xl shadow-md p-4 md:p-6 text-center border border-blue-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3 className="text-2xl md:text-3xl font-extrabold text-blue-900">{stat.number}</h3>
              <p className="text-gray-600 font-medium text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Support Options */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How You Can Help
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Together, we can end water scarcity in Garissa — one project, one
            community, one act of kindness at a time.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-10">
          {supportOptions.map((option, i) => (
            <motion.div
              key={i}
              className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div
                className={`bg-gradient-to-br ${option.gradient} p-6 md:p-8 flex flex-col h-full`}
              >
                <div className="mb-4 md:mb-6">{option.icon}</div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  {option.title}
                </h3>
                <p className="text-blue-50 mb-4 flex-grow text-sm md:text-base">{option.description}</p>
                <div className="bg-white/20 rounded-lg p-3 md:p-4 text-white text-xs md:text-sm font-medium mb-4 md:mb-6">
                  {option.impact}
                </div>
                <button 
                  onClick={() => handleButtonClick(option)}
                  className="bg-white text-blue-900 font-semibold rounded-lg py-2 md:py-3 hover:bg-blue-50 transition-colors text-sm md:text-base"
                >
                  {option.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Financial Transparency */}
      <div className="bg-white py-16 md:py-20 border-t border-blue-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
              Where Your Support Goes
            </h2>
            <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
              Every contribution is used transparently to bring lasting change.
              We ensure the highest standards of accountability in our work.
            </p>
            <div className="space-y-4 md:space-y-6">
              {[
                { label: "Water Infrastructure", value: 70, color: "bg-blue-600" },
                { label: "Community Training", value: 15, color: "bg-green-500" },
                { label: "Operations", value: 10, color: "bg-purple-500" },
                { label: "Administration", value: 5, color: "bg-yellow-500" },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-gray-700 font-medium text-sm md:text-base">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 md:h-3 rounded-full">
                    <div
                      className={`${item.color} h-2 md:h-3 rounded-full`}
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
            className="bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8 shadow"
          >
            <h3 className="text-xl md:text-2xl font-bold text-blue-900 mb-3 md:mb-4">
              Financial Transparency
            </h3>
            <p className="text-gray-700 mb-4 md:mb-6 text-sm md:text-base">
              We ensure 85% of every donation directly funds clean water
              initiatives and training programs in Garissa.
            </p>
            <button 
              onClick={handleDownloadReport}
              className="bg-blue-900 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors text-sm md:text-base"
            >
              Download Annual Report
            </button>
          </motion.div>
        </div>
      </div>

      {/* Donation Modal */}
      {showDonationModal && selectedOption && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-md w-full p-6 my-8"
          >
            <div className="text-center mb-4">
              <FaDonate className="text-4xl text-blue-600 mx-auto mb-2" />
              <h3 className="text-2xl font-bold">Make a Donation Pledge</h3>
              <p className="text-gray-600 text-sm mt-1">
                Your pledge helps bring clean water to communities in need
              </p>
            </div>
            
            <form onSubmit={handleDonationSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="+254 700 000 000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Donation Amount (USD) *</label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {donationAmounts.map(amount => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setDonationAmount(amount)}
                      className={`py-2 rounded-lg border transition-colors ${
                        donationAmount === amount 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(Number(e.target.value))}
                  placeholder="Or enter custom amount"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  min="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                <textarea
                  value={donationMessage}
                  onChange={(e) => setDonationMessage(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Any message or dedication..."
                ></textarea>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-xs text-blue-800">
                  <strong>💙 No payment required now.</strong> This is a donation pledge. 
                  Our team will contact you to complete the donation process.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    'Submit Pledge'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDonationModal(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Modal for Volunteer/Partner Form */}
      {showModal && selectedOption && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-md w-full p-6 my-8"
          >
            <h3 className="text-2xl font-bold mb-2">Join as {selectedOption.title}</h3>
            <p className="text-gray-600 mb-6 text-sm">
              Fill out the form below and we'll get back to you within 24-48 hours.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="+254 700 000 000"
                />
              </div>

              {selectedOption.action === 'partner' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Organization/Company</label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Organization name"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message / Why are you interested? *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell us why you want to get involved..."
                ></textarea>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Support;