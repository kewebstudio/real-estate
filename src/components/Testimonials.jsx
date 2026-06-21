import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Home Buyer",
    review: "Smooth process and excellent property options.",
  },
  {
    name: "Priya Reddy",
    role: "Investor",
    review: "Great investment guidance and professional service.",
  },
  {
    name: "Arjun Verma",
    role: "Business Owner",
    review: "Found the perfect commercial space quickly.",
  },
  {
    name: "Sneha Patel",
    role: "Property Buyer",
    review: "Transparent dealings and friendly team.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-slate-50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-amber-500 uppercase tracking-[3px] font-medium">
            Testimonials
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3">
            Happy Clients
          </h2>

          <p className="text-slate-500 mt-4">
            Trusted by buyers, investors and businesses.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-4 md:p-6 shadow-md hover:shadow-xl transition"
            >

              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="text-xs md:text-sm text-slate-600 mb-4">
                "{testimonial.review}"
              </p>

              <div className="flex items-center gap-3">

                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-xs md:text-sm">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h4 className="text-xs md:text-sm font-semibold text-slate-900">
                    {testimonial.name}
                  </h4>

                  <p className="text-[10px] md:text-xs text-slate-500">
                    {testimonial.role}
                  </p>
                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;