import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
} from "lucide-react";

import office from "../assets/office.jpg";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    value: "Hitech City, Hyderabad",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@horizonproperties.com",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Mon - Sat | 9 AM - 7 PM",
  },
];

const Contact = () => {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white pt-28 md:pt-36 pb-14 md:pb-20 px-5">
        <div className="max-w-5xl mx-auto text-center">

          <span className="inline-block px-5 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 uppercase tracking-[3px] text-xs md:text-sm font-medium">
            Contact Horizon Properties
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            Find Your
            <span className="text-amber-400">
              {" "}Dream Property
            </span>
          </h1>

          <p className="text-slate-300 mt-5 max-w-2xl mx-auto text-base md:text-lg">
            Looking for apartments, villas or commercial spaces?
            Share your requirements and our experts will contact you shortly.
          </p>

        </div>
      </section>

      {/* Contact Section */}
      <section className="py-10 md:py-16 px-5 bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-8">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >

            <img
              src={office}
              alt="Office"
              className="w-full h-64 md:h-80 object-cover rounded-3xl shadow-xl"
            />

            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-4 shadow-md border border-slate-100 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-white" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="text-slate-500 text-sm mt-1 leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-6 md:p-10"
          >

            <div className="flex items-center gap-3 mb-6">
              <Building2
                className="text-amber-500"
                size={28}
              />

              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Request Consultation
              </h2>
            </div>

            <form className="space-y-5">

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />

              </div>

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />

              <div className="grid md:grid-cols-2 gap-4">

                <select className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Commercial Space</option>
                </select>

                <select className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500">
                  <option>Budget Range</option>
                  <option>₹50L - ₹1Cr</option>
                  <option>₹1Cr - ₹2Cr</option>
                  <option>₹2Cr - ₹5Cr</option>
                  <option>₹5Cr+</option>
                </select>

              </div>

              <textarea
                rows="5"
                placeholder="Tell us about your property requirements..."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-amber-500"
              />

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-xl font-semibold transition duration-300"
              >
                Request Free Consultation
              </button>

            </form>

          </motion.div>

        </div>
      </section>

    </>
  );
};

export default Contact;