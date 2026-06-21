import { motion } from "framer-motion";

import meeting from "../assets/meeting.jpg";
import keys from "../assets/property-keys.jpg";
import agent from "../assets/agent.jpg";
import office from "../assets/office.jpg";

const features = [
  {
    image: meeting,
    title: "Expert Consultation",
    description: "Professional guidance for smart property decisions.",
  },
  {
    image: keys,
    title: "Trusted Deals",
    description: "Secure and transparent transactions every time.",
  },
  {
    image: agent,
    title: "Dedicated Agents",
    description: "Experienced experts helping you find the right property.",
  },
  {
    image: office,
    title: "Full Support",
    description: "End-to-end assistance throughout your journey.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-amber-500 uppercase tracking-[3px] font-medium">
            Why Choose Us
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3">
            Experience The Difference
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto mt-4">
            Trusted expertise, premium listings and personalized service.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-28 md:h-52 object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-3 md:p-5">

                <h3 className="text-sm md:text-xl font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>

                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;