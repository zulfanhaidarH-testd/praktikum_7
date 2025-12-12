import React from "react";
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-blue-700 text-white mt-20 pt-16 pb-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">


        <div>
          <div className="flex items-center gap-3">
            <img src="/img/logo_white.png" alt="logo" className="w-10" />
            <h3 className="text-xl font-bold">ruang<br />ekspresi</h3>
          </div>

          <p className="mt-4 text-sm leading-relaxed">
            Wadah kreatif dan kompetitif untuk mahasiswa yang ingin
            mengembangkan potensi melalui ideation, creation,
            collaboration, dan guidance.
          </p>

  
          <div className="mt-6 space-y-3 text-sm">
            <p className="flex gap-3 items-start">
              <FiMapPin size={18} />
              Jl. Ringroad Selatan, Kragilan, Tamantirto, Kec.
              Banguntapan, Bantul, DI Yogyakarta 55181
            </p>
            <p className="flex gap-3 items-center">
              <FiMail size={18} /> ruang_ekspresi@webmail.uad.ac.id
            </p>
            <p className="flex gap-3 items-center">
              <FiPhone size={18} /> (0274) 511830
            </p>
          </div>
        </div>


        <div>
          <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>About</li>
            <li>Program</li>
            <li>Projects</li>
            <li>Testimonials</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-4">Programs</h4>
          <ul className="space-y-2 text-sm">
            <li>Career Talks</li>
            <li>Extra Classes</li>
            <li>Project Work</li>
            <li>Mentoring</li>
          </ul>

          <div className="mt-5 flex justify-end">
            <img
              src="/img/avatar.jpg"
              alt="profile"
              className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-blue-500 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Ruang Ekspresi | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
