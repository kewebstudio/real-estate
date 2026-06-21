import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">

      {/* MOBILE FOOTER */}
      <div className="block lg:hidden">

        <div className="px-6 py-10 text-center">

          <img
            src={logo}
            alt="Horizon Properties"
            className="h-16 mx-auto mb-4"
          />

          <h3 className="text-xl font-semibold">
            Horizon Properties
          </h3>

          <p className="text-slate-400 mt-2">
            Premium Real Estate Solutions
          </p>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 mt-6">

            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
            >
              <FaFacebookF
                className="text-[#1877F2]"
                size={18}
              />
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
            >
              <FaInstagram
                className="text-[#E4405F]"
                size={18}
              />
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
            >
              <FaLinkedinIn
                className="text-[#0A66C2]"
                size={18}
              />
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
            >
              <FaWhatsapp
                className="text-[#25D366]"
                size={18}
              />
            </a>

          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-6 mt-8">

            <Link
              to="/"
              className="text-slate-300 hover:text-amber-400 transition"
            >
              Home
            </Link>

            <Link
              to="/properties"
              className="text-slate-300 hover:text-amber-400 transition"
            >
              Properties
            </Link>

            <Link
              to="/about"
              className="text-slate-300 hover:text-amber-400 transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-slate-300 hover:text-amber-400 transition"
            >
              Contact
            </Link>

          </div>

          <div className="border-t border-slate-800 mt-8 pt-5">

            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Horizon Properties
            </p>

            <p className="text-slate-500 text-sm mt-1">
              Designed by KEWebStudio
            </p>

          </div>

        </div>

      </div>

      {/* DESKTOP FOOTER */}
      <div className="hidden lg:block">

        <div className="max-w-7xl mx-auto px-10 py-16">

          <div className="grid grid-cols-4 gap-12">

            {/* Company */}
            <div>

              <img
                src={logo}
                alt="Horizon Properties"
                className="h-14 mb-4"
              />

              <p className="text-slate-400 leading-relaxed">
                Discover premium apartments, luxury villas and
                commercial properties tailored to your lifestyle
                and investment goals.
              </p>

              <div className="flex gap-4 mt-6">

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
                >
                  <FaFacebookF className="text-[#1877F2]" />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
                >
                  <FaInstagram className="text-[#E4405F]" />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
                >
                  <FaLinkedinIn className="text-[#0A66C2]" />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:scale-110 transition"
                >
                  <FaWhatsapp className="text-[#25D366]" />
                </a>

              </div>

            </div>

            {/* Quick Links */}
            <div>

              <h3 className="text-xl font-semibold mb-5">
                Quick Links
              </h3>

              <ul className="space-y-3 text-slate-400">

                <li>
                  <Link
                    to="/"
                    className="hover:text-amber-400 transition"
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    to="/properties"
                    className="hover:text-amber-400 transition"
                  >
                    Properties
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about"
                    className="hover:text-amber-400 transition"
                  >
                    About
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact"
                    className="hover:text-amber-400 transition"
                  >
                    Contact
                  </Link>
                </li>

              </ul>

            </div>

            {/* Property Types */}
            <div>

              <h3 className="text-xl font-semibold mb-5">
                Properties
              </h3>

              <ul className="space-y-3 text-slate-400">
                <li>Apartments</li>
                <li>Luxury Villas</li>
                <li>Commercial Spaces</li>
                <li>Investments</li>
              </ul>

            </div>

            {/* Contact */}
            <div>

              <h3 className="text-xl font-semibold mb-5">
                Contact
              </h3>

              <div className="space-y-3 text-slate-400">
                <p>📍 Hyderabad, Telangana</p>
                <p>📞 +91 98765 43210</p>
                <p>✉️ info@horizonproperties.com</p>
              </div>

            </div>

          </div>

          <div className="border-t border-slate-800 mt-12 pt-6 flex justify-between">

            <p className="text-slate-500">
              © {new Date().getFullYear()} Horizon Properties
            </p>

            <p className="text-slate-500">
              Designed by KEWebStudio
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;