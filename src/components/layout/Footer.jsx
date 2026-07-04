import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";
import contact from "../../data/contact";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

          {/* Left */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white">
              Simran
            </h2>

            <p className="text-blue-400 mt-2 text-lg">
              Aspiring Network Engineer | CCNA Learner
            </p>

            <p className="text-slate-400 mt-4 max-w-md">
              Passionate about networking, routing, switching, cloud technologies,
              and enterprise infrastructure. Currently seeking opportunities in
              Network Engineering and IT Infrastructure.
            </p>
          </div>

          {/* Right */}
          <div className="flex gap-5">

            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition duration-300"
            >
              <FaGithub className="text-white text-xl" />
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition duration-300"
            >
              <FaLinkedin className="text-white text-xl" />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=simrangrak1761@gmail.com&su=Network%20Engineering%20Opportunity" 
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition duration-300"
            >
              <FaEnvelope className="text-white text-xl" />
            </a>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-400 text-sm text-center md:text-left">
            © {year} Simran. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-slate-400 text-sm">
            Built with
            <FaHeart className="text-red-500" />
            using React, Tailwind CSS & Vite
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;