import React from "react";

const DefaultDisplay = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">


      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-snug text-gray-800">
          <span className="text-blue-700">RUANG EKSPRESI :</span> Wadah
          <br /> kreatif & Kompetitif
          <br /> Mahasiswa
        </h1>


        <div className="flex flex-wrap gap-3 mt-6">
          <span className="bg-yellow-200 px-5 py-2 rounded-full font-medium text-gray-700">
            Ideation
          </span>
          <span className="bg-green-200 px-5 py-2 rounded-full font-medium text-gray-700">
            Creation
          </span>
          <span className="bg-blue-200 px-5 py-2 rounded-full font-medium text-gray-700">
            Collaboration
          </span>
          <span className="bg-pink-200 px-5 py-2 rounded-full font-medium text-gray-700">
            Guidance & Support
          </span>
        </div>
      </div>


      <div className="flex justify-center">
        <img
          src="https://images.unsplash.com/photo-1551434678-e076c223a692"
          alt="students collaboration"
          className="rounded-xl shadow-lg w-full max-w-md"
        />
      </div>

    </section>
  );
};

export default DefaultDisplay;
