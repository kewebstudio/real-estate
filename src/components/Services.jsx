import { motion } from "framer-motion";
import {
  Home,
  Building2,
  KeyRound,
  BadgeDollarSign,
} from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Property Buying",
    description: "Premium homes and villas.",
  },
  {
    icon: Building2,
    title: "Commercial Spaces",
    description: "Offices and retail properties.",
  },
  {
    icon: KeyRound,
    title: "Property Rental",
    description: "Rental solutions for every need.",
  },
  {
    icon: BadgeDollarSign,
    title: "Investment Consulting",
    description: "Smart real estate investments.",
  },
];

const Services = () => {
  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-amber-500 uppercase tracking-[3px] font-medium">
            Our Services
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3">
            Real Estate Solutions
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto mt-4">
            Buy, rent and invest with confidence.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-slate-50 hover:bg-slate-900 rounded-2xl p-4 md:p-6 transition-all duration-300 shadow-md hover:shadow-xl"
              >

                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-amber-500 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-white" />
                </div>

                <h3 className="text-sm md:text-xl font-semibold text-slate-900 group-hover:text-white transition">
                  {service.title}
                </h3>

                <p className="text-xs md:text-sm text-slate-500 group-hover:text-slate-300 mt-2 leading-relaxed">
                  {service.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Services;