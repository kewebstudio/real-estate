import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import hero from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Luxury Property"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10 w-full pt-24 md:pt-32">

        <div className="max-w-3xl">

          {/* Badge */}
          <motion.span
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center bg-amber-500/15 border border-amber-500/30 text-amber-400 px-4 py-2 rounded-full text-xs md:text-sm font-medium backdrop-blur-md"
          >
            Premium Real Estate Solutions
          </motion.span>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-7xl font-bold text-white leading-tight mt-5"
          >
            Find Your
            <span className="text-amber-400"> Dream Property </span>
            With Confidence
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-slate-300 text-base md:text-xl mt-5 leading-relaxed max-w-2xl"
          >
            Explore luxury apartments, modern villas and commercial
            properties in Hyderabad's most desirable locations.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 mt-8"
          >
            <Link
              to="/properties"
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full flex items-center justify-center gap-2 transition"
            >
              Browse Properties
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="border border-white/20 text-white px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-white hover:text-slate-900 transition"
            >
              Contact Us
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-8 mt-10 text-white"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-amber-400">
                1200+
              </h3>
              <p className="text-sm text-slate-300">
                Properties
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-amber-400">
                850+
              </h3>
              <p className="text-sm text-slate-300">
                Clients
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-amber-400">
                15+
              </h3>
              <p className="text-sm text-slate-300">
                Years
              </p>
            </div>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-10 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

              <input
                type="text"
                placeholder="Location"
                className="bg-white/10 text-white placeholder:text-slate-300 px-4 py-3 rounded-xl outline-none"
              />

              <select className="bg-white/10 text-white px-4 py-3 rounded-xl outline-none">
                <option className="text-black">Property Type</option>
                <option className="text-black">Apartment</option>
                <option className="text-black">Villa</option>
                <option className="text-black">Commercial</option>
              </select>

              <select className="bg-white/10 text-white px-4 py-3 rounded-xl outline-none">
                <option className="text-black">Budget</option>
                <option className="text-black">₹50L - ₹1Cr</option>
                <option className="text-black">₹1Cr - ₹2Cr</option>
                <option className="text-black">₹2Cr+</option>
              </select>

              <button className="bg-amber-500 hover:bg-amber-600 text-white rounded-xl flex items-center justify-center gap-2 font-medium transition">
                <Search size={18} />
                Search
              </button>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;