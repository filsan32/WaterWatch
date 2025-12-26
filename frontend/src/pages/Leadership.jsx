import React from "react";

const leaders = [
  {
    name: "Eng. Abdullahi Hassan",
    position: "Executive Director, GWMS",
    image:
      "https://img.freepik.com/free-photo/portrait-smiling-middle-aged-businessman_1262-14910.jpg",
    bio: "Over 15 years of experience in water engineering, project design, and sustainable water solutions across ASAL regions.",
  },
  {
    name: "Fatuma Noor",
    position: "Head of Community Engagement",
    image:
      "https://img.freepik.com/premium-photo/portrait-black-african-woman-smiling-camera-business-environment_1029479-52110.jpg",
    bio: "Leads community outreach, women's empowerment, and youth inclusion programs focused on water access and hygiene.",
  },
  {
    name: "Mohamed Ibrahim",
    position: "Technical Operations Lead",
    image:
      "https://img.freepik.com/free-photo/african-american-man-worker-yellow-uniform_1303-27704.jpg",
    bio: "Specialist in borehole maintenance, pump repair, and rural water infrastructure monitoring.",
  },
  {
    name: "Dr. Amina Ali",
    position: "Health & WASH Advisor",
    image:
      "https://img.freepik.com/premium-photo/young-female-doctor-with-stethoscope-neck_1020394-3443.jpg",
    bio: "Public health expert focusing on waterborne disease prevention and community hygiene education.",
  },
  {
    name: "Yusuf Abdikadir",
    position: "Finance & Grants Manager",
    image:
      "https://img.freepik.com/premium-photo/portrait-business-man-working-office_1029479-9506.jpg",
    bio: "Manages budgets, donor reporting, financial compliance, and resource mobilization.",
  },
];

const LeadershipBoard = () => {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-blue-900 mb-6">
          Leadership Board
        </h2>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-10">
          Our leadership team is composed of experienced professionals dedicated to ensuring
          sustainable, community-driven water management solutions for Garissa County.
        </p>

        {/* Leader Cards */}
        <div className="grid md:grid-cols-3 gap-10 mt-10">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              <img
                src={leader.image}
                alt={leader.name}
                className="w-32 h-32 object-cover rounded-full mx-auto mb-4 shadow-md"
              />

              <h3 className="text-xl font-bold text-blue-800 mb-1">
                {leader.name}
              </h3>
              <p className="text-blue-600 font-medium mb-3">
                {leader.position}
              </p>

              <p className="text-gray-600 text-sm leading-relaxed">{leader.bio}</p>
            </div>
          ))}
        </div>

        {/* Leadership Vision Section */}
        <div className="mt-16 bg-white p-10 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">
            Leadership Approach
          </h3>

          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Our leadership board is committed to transparency, community involvement,
            sustainability, and evidence-based decision-making. We prioritize long-term water
            solutions that uplift the entire community, especially vulnerable groups.
          </p>

          <p className="text-gray-700 text-lg">
            With strong governance and community-first strategies, GWMS continues to strengthen
            water security and resilience throughout Garissa County.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeadershipBoard;
