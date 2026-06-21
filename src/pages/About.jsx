import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import team from "../assets/team.jpg";
import office from "../assets/office.jpg";
import meeting from "../assets/meeting.jpg";

const About = () => {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-24 md:pt-32 pb-14 md:pb-20 px-5 md:px-10">
        <div className="max-w-6xl mx-auto text-center">

          <span className="text-amber-400 uppercase tracking-[3px] text-sm font-medium">
            About Horizon Properties
          </span>

          <h1 className="text-3xl md:text-6xl font-bold mt-4 leading-tight">
            Building Trust Through
            <span className="text-amber-400 block md:inline">
              {" "}Real Estate Excellence
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-300 mt-5 text-base md:text-lg">
            Helping families, investors and businesses discover premium
            real estate opportunities through trusted guidance and
            market expertise.
          </p>

        </div>
      </section>

      {/* Story */}
      <section className="py-14 md:py-20 px-5 md:px-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={office}
              alt=""
              className="rounded-3xl shadow-xl w-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-500 uppercase tracking-[3px] text-sm font-medium">
              Our Story
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4 text-slate-900">
              Your Trusted Real Estate Partner
            </h2>

            <p className="text-slate-600 mb-4 leading-relaxed">
              At Horizon Properties, we believe every property
              represents a dream, an investment and a future.
            </p>

            <p className="text-slate-600 leading-relaxed">
              Through transparency, integrity and personalized service,
              we help clients make confident property decisions that
              create long-term value.
            </p>

          </motion.div>

        </div>
      </section>

      {/* Mission + Vision */}
      <section className="py-14 md:py-20 px-5 md:px-10 bg-slate-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Our Mission
            </h3>

            <p className="text-slate-600 leading-relaxed">
              Simplifying property buying, selling and investing
              through trusted advice and exceptional service.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              Our Vision
            </h3>

            <p className="text-slate-600 leading-relaxed">
              Becoming Hyderabad's most trusted real estate partner
              through professionalism and innovation.
            </p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 md:py-20 px-5 md:px-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 items-center">

          <div>
            <span className="text-amber-500 uppercase tracking-[3px] text-sm font-medium">
              Why Choose Us
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-5 text-slate-900">
              Delivering Confidence In Every Deal
            </h2>

            <div className="grid sm:grid-cols-2 gap-3 text-slate-600">
              <div>✓ Verified Listings</div>
              <div>✓ Expert Guidance</div>
              <div>✓ Transparent Deals</div>
              <div>✓ Dedicated Support</div>
              <div>✓ Local Expertise</div>
              <div>✓ Premium Properties</div>
            </div>
          </div>

          <img
            src={meeting}
            alt=""
            className="rounded-3xl shadow-xl w-full"
          />

        </div>
      </section>

      {/* Team */}
      <section className="py-14 md:py-20 px-5 md:px-10 bg-slate-50">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-8">
            <span className="text-amber-500 uppercase tracking-[3px] text-sm font-medium">
              Our Team
            </span>

            <h2 className="text-3xl md:text-5xl font-bold mt-3 text-slate-900">
              Dedicated Professionals
            </h2>
          </div>

          <img
            src={team}
            alt=""
            className="rounded-3xl shadow-xl w-full"
          />

        </div>
      </section>

      {/* Stats */}
      <section className="py-14 md:py-20 px-5 md:px-10 bg-slate-900">
        <div className="max-w-6xl mx-auto">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">

            <div>
              <h3 className="text-3xl md:text-5xl font-bold text-amber-400">
                1200+
              </h3>
              <p className="text-slate-300 mt-1">
                Properties
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-5xl font-bold text-amber-400">
                850+
              </h3>
              <p className="text-slate-300 mt-1">
                Clients
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-5xl font-bold text-amber-400">
                50+
              </h3>
              <p className="text-slate-300 mt-1">
                Locations
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-5xl font-bold text-amber-400">
                15+
              </h3>
              <p className="text-slate-300 mt-1">
                Years
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 px-5 bg-amber-500">
        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Ready To Find Your Property?
          </h2>

          <p className="text-white/90 mt-4">
            Connect with our experts today and start your journey.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-6 bg-white text-slate-900 px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Get Consultation
          </Link>

        </div>
      </section>
    </>
  );
};

export default About;