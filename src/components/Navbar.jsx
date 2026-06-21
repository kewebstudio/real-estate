import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleConsultation = () => {
    setIsOpen(false);
    navigate("/contact");
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/95 backdrop-blur-xl shadow-xl"
          : "bg-slate-950/60 backdrop-blur-lg"
      }`}
    >
      <div className="h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="Horizon Properties"
              className="h-9 md:h-12 w-auto object-contain"
            />

            <div>
              <h1 className="text-white font-bold text-sm md:text-lg leading-none">
                Horizon
              </h1>

              <p className="text-amber-400 text-[8px] md:text-[10px] tracking-[3px] uppercase mt-1">
                Properties
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive
                      ? "text-amber-400"
                      : "text-white hover:text-amber-400"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <button
              onClick={handleConsultation}
              className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full transition duration-300 shadow-lg"
            >
              Get Consultation
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white"
          >
            {isOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>

        </div>
      </div>

      <div className="h-px bg-white/10" />

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[450px]" : "max-h-0"
        }`}
      >
        <div className="bg-slate-950/95 backdrop-blur-xl px-5 py-6">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `font-medium text-lg ${
                    isActive
                      ? "text-amber-400"
                      : "text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <button
              onClick={handleConsultation}
              className="bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-full font-medium transition duration-300"
            >
              Get Consultation
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;