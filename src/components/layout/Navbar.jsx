import { useState } from "react";
import { Link } from "react-scroll";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import navLinks from "../../data/navLinks";
import portfolio from "../../data/portfolio";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* Logo */}

        <h1 className="text-2xl font-bold text-cyan-400 cursor-pointer">
          {portfolio.personal.name}
        </h1>

        {/* Desktop Menu */}

        <ul className="hidden md:flex items-center gap-10">

          {navLinks.map((item) => (
            <li key={item.id}>
              <Link
                to={item.id}
                smooth={true}
                duration={500}
                offset={-80}
                spy={true}
                activeClass="text-cyan-400"
                className="cursor-pointer hover:text-cyan-400 transition text-slate-300"
              >
                {item.title}
              </Link>
            </li>
          ))}

        </ul>

        {/* Mobile Menu Button */}

        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">

          <ul className="flex flex-col items-center py-6 gap-6">

            {navLinks.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.id}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer text-lg hover:text-cyan-400"
                >
                  {item.title}
                </Link>
              </li>
            ))}

          </ul>

        </div>
      )}
    </nav>
  );
};

export default Navbar;