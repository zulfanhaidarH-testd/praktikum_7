import React from "react";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Mahasiswa Sistem Informasi",
    text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain",
    avatar: "/img/avatar.jpg"
  },
  {
    name: "Budi Santoso",
    role: "Mahasiswa Sistem Informasi",
    text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain",
    avatar: "/img/avatar.jpg"
  },
  {
    name: "Budi Santoso",
    role: "Mahasiswa Sistem Informasi",
    text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain",
    avatar: "/img/avatar.jpg"
  },
  {
    name: "Budi Santoso",
    role: "Mahasiswa Sistem Informasi",
    text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain",
    avatar: "/img/avatar.jpg"
  },
  {
    name: "Budi Santoso",
    role: "Mahasiswa Sistem Informasi",
    text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain",
    avatar: "/img/avatar.jpg"
  },
  {
    name: "Budi Santoso",
    role: "Mahasiswa Sistem Informasi",
    text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain",
    avatar: "/img/avatar.jpg"
  },
];

const Ulasan = () => {
  return (
    <section className="py-20 bg-white" id="ulasan">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-4">
        {testimonials.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-3"
          >
 
            <div className="flex items-center gap-4">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-gray-800">{item.name}</h4>
                <p className="text-blue-600 text-sm">{item.role}</p>
              </div>
            </div>


            <p className="text-gray-600 text-sm leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ulasan;
