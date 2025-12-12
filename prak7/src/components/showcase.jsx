import React, { useState } from "react";
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const Showcase = () => {
  const projects = [
    {
      category: "UI/UX Design",
      title: "Creative Portfolio Platform",
      description:
        "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas",
      makers: [
        { name: "Budi Santoso", role: "Frontend Developer" },
        { name: "Budi Santoso", role: "Frontend Developer" },
        { name: "Budi Santoso", role: "Frontend Developer" },
      ],
      image: "/img/project_team.jpg", 
    },
  ];

  const [index] = useState(0);

  return (
    <section className="py-20 bg-white" id="showcase">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">
          Showcase <span className="text-blue-600">Student Projects</span>
        </h2>
        <p className="text-gray-500 mt-2">
          Karya-karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi
        </p>
      </div>

      <div className="max-w-5xl mx-auto bg-pink-50 rounded-2xl shadow p-10 flex flex-col md:flex-row justify-between gap-10">


        <button className="hidden md:flex items-center justify-center w-10 h-10 bg-white shadow rounded-full">
          <FiArrowLeft size={22} />
        </button>


        <div className="flex-1">
          <span className="text-xs bg-blue-100 px-3 py-1 rounded-full font-semibold text-blue-600">
            {projects[index].category}
          </span>

          <h3 className="text-2xl font-bold text-gray-800 mt-4">
            {projects[index].title}
          </h3>

          <p className="text-gray-600 mt-2">
            {projects[index].description}
          </p>

          <div className="mt-5">
            <h4 className="font-semibold text-gray-800">Tim Pembuat :</h4>
            <ul className="mt-2 space-y-2">
              {projects[index].makers.map((m, i) => (
                <li key={i} className="flex items-center gap-3">
                  <img
                    src="/img/avatar.jpg"
                    className="w-8 h-8 rounded-full"
                    alt="avatar"
                  />
                  <div>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-sm text-gray-500">{m.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <button className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg shadow">
            Live Demo
          </button>
        </div>

        <div className="flex-1">
          <img
            src={projects[index].image}
            alt="project"
            className="rounded-xl border-4 border-pink-300 shadow"
          />
        </div>

        <button className="hidden md:flex items-center justify-center w-10 h-10 bg-white shadow rounded-full">
          <FiArrowRight size={22} />
        </button>
      </div>
    </section>
  );
};

export default Showcase;
