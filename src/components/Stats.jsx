import { motion } from "framer-motion";

const stats = [
  {
    number: "1200+",
    label: "Properties Listed",
  },
  {
    number: "850+",
    label: "Happy Clients",
  },
  {
    number: "50+",
    label: "Prime Locations",
  },
  {
    number: "15+",
    label: "Years Experience",
  },
];

const Stats = () => {
  return (
    <section className="py-20 px-5 md:px-10 bg-slate-900">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-amber-400 uppercase tracking-[3px] font-medium">
            Our Achievements
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Trusted By Thousands
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto mt-4">
            Delivering premium real estate experiences with trust,
            transparency, and excellence.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center hover:border-amber-500/40 transition duration-300"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-amber-400 mb-3">
                {stat.number}
              </h3>

              <p className="text-slate-300 text-sm md:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Stats;