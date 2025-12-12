import React from "react";
import { FiCalendar } from 'react-icons/fi';

const JadwalProgram = () => {
  return (
    <section className="py-16 bg-white" id="jadwal-program">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          Jadwal & <span className="text-blue-600">Program Kegiatan</span>
        </h2>
        <p className="text-gray-500 mt-2">
          Program terstruktur yang dirancang untuk mengoptimalkan pembelajaran dan
          pengembangan skill setiap Sabtu
        </p>
      </div>

      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8 mt-10">
        <div className="flex items-center justify-center gap-2 text-blue-600 font-semibold">
          <FiCalendar size={20} />
          <span>Setiap Sabtu</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <div className="bg-gradient-to-r from-blue-100 to-green-100 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-gray-800">Sesi Pagi</h3>
            <p className="text-blue-700 font-semibold mt-1">09.00 – 12.00 WIB</p>
            <p className="text-gray-600 text-sm mt-2">
              Workshop, Career Talks, dan Extra Classes intensif
            </p>
          </div>


          <div className="bg-gradient-to-r from-yellow-100 to-green-100 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold text-gray-800">Sesi Sore</h3>
            <p className="text-blue-700 font-semibold mt-1">16.00 – 19.00 WIB</p>
            <p className="text-gray-600 text-sm mt-2">
              Project Work, Mentoring, dan Collaboration Session
            </p>
          </div>
        </div>
      </div>


      <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-6 mt-14">
        <div className="bg-yellow-200 p-6 rounded-xl shadow">
          <h4 className="font-bold text-gray-800">Career Talks</h4>
          <p className="text-gray-600 text-sm mt-2">
            Sesi sharing dari praktisi industri dan alumni sukses
          </p>
        </div>

        <div className="bg-green-200 p-6 rounded-xl shadow">
          <h4 className="font-bold text-gray-800">Extra Classes</h4>
          <p className="text-gray-600 text-sm mt-2">
            Kelas tambahan skill development dan workshop teknis
          </p>
        </div>

        <div className="bg-blue-200 p-6 rounded-xl shadow">
          <h4 className="font-bold text-gray-800">Project Work</h4>
          <p className="text-gray-600 text-sm mt-2">
            Mengerjakan project nyata dengan bimbingan mentor
          </p>
        </div>

        <div className="bg-pink-200 p-6 rounded-xl shadow">
          <h4 className="font-bold text-gray-800">Mentoring</h4>
          <p className="text-gray-600 text-sm mt-2">
            Sesi konsultasi personal dengan mentor berpengalaman
          </p>
        </div>
      </div>
    </section>
  );
};

export default JadwalProgram;
