import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="py-20 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] bg-slate-900 text-white"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900" />

          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl" />

          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl" />

          <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
            <span className="uppercase tracking-[4px] text-amber-400 text-sm font-medium">
              Ready To Move?
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight max-w-4xl mx-auto">
              Find Your Dream Property With Horizon Properties
            </h2>

            <p className="text-slate-300 mt-6 max-w-2xl mx-auto text-lg">
              Explore premium apartments, luxury villas, and commercial
              properties in Hyderabad's most sought-after locations.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
              <Link
                to="/properties"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-medium transition-all duration-300"
              >
                Browse Properties
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:bg-white hover:text-slate-900 px-8 py-4 rounded-full font-medium transition-all duration-300"
              >
                <Phone size={18} />
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;