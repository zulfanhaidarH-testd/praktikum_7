import React from "react";
import { FiActivity, FiTool, FiUsers, FiBookOpen } from "react-icons/fi";

const Skills = () => {
  const pillars = [
    {
      title: "Ideation",
      icon: <FiActivity size={28} />,
      desc: "Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan workshop terarah.",
      bg: "bg-yellow-200",
    },
    {
      title: "Creation",
      icon: <FiTool size={28} />,
      desc: "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi terkini.",
      bg: "bg-green-200",
    },
    {
      title: "Collaboration",
      icon: <FiUsers size={28} />,
      desc: "Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang komprehensif.",
      bg: "bg-blue-200",
    },
    {
      title: "Guidance & Support",
      icon: <FiBookOpen size={28} />,
      desc: "Mendapat bimbingan mentor berpengalaman dan akses ke berbagai resources pembelajaran.",
      bg: "bg-pink-200",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 text-center">

      <h2 className="text-3xl font-bold text-gray-800">
        Empat Pilar <span className="text-blue-700">Ruang Ekspresi</span>
      </h2>
      <p className="text-gray-600 mt-2">
        komprehensif yang dirancang untuk mengembangkan potensi kreatif mahasiswa melalui pendekatan holistik
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
        {pillars.map((p, index) => (
          <div 
            key={index} 
            className={`${p.bg} p-6 rounded-xl shadow hover:shadow-lg transition`}
          >
            <div className="flex items-center justify-center mb-3">
              <div className="w-16 h-16 rounded-full bg-white/70 flex items-center justify-center text-blue-700 shadow-sm">
                {p.icon}
              </div>
            </div>
            <h3 className="font-bold text-lg text-gray-800">{p.title}</h3>
            <p className="text-gray-600 text-sm mt-2">{p.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Skills;
