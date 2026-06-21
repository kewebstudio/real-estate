import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Bed,
  Bath,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { properties } from "../data/properties";

const FeaturedProperties = () => {
  return (
    <section className="py-14 md:py-20 px-4 md:px-10 bg-slate-50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <span className="text-amber-600 font-medium uppercase tracking-widest">
            Featured Properties
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3">
            Handpicked For You
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto mt-4">
            Discover premium homes, luxury villas and commercial spaces.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {properties.slice(0, 4).map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >

              {/* Image */}
              <Link to={`/property/${property.id}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-32 md:h-56 object-cover group-hover:scale-105 transition duration-500"
                  />

                  <span className="absolute top-2 left-2 bg-amber-500 text-white text-[10px] md:text-xs px-2 py-1 rounded-full">
                    {property.type}
                  </span>
                </div>
              </Link>

              {/* Content */}
              <div className="p-3 md:p-5">

                <h3 className="text-sm md:text-xl font-bold text-slate-900 line-clamp-2">
                  {property.title}
                </h3>

                <div className="flex items-center gap-1 text-slate-500 text-xs md:text-sm mt-2">
                  <MapPin size={14} />
                  <span className="truncate">
                    {property.location}
                  </span>
                </div>

                <div className="flex justify-between text-xs md:text-sm border-y border-slate-100 py-3 my-3">

                  <div className="flex items-center gap-1">
                    <Bed size={14} />
                    <span>{property.bedrooms}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Bath size={14} />
                    <span>{property.bathrooms}</span>
                  </div>

                </div>

                <div className="mb-3">
                  <p className="text-[10px] md:text-xs text-slate-400">
                    Starting From
                  </p>

                  <h4 className="text-sm md:text-xl font-bold text-amber-600">
                    {property.price}
                  </h4>
                </div>

                <Link
                  to={`/property/${property.id}`}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-2.5 rounded-xl hover:bg-amber-500 transition text-xs md:text-sm"
                >
                  View More
                  <ArrowRight size={14} />
                </Link>

              </div>

            </motion.div>
          ))}

        </div>

        {/* View All */}
        <div className="text-center mt-10">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-amber-500 transition"
          >
            View All Properties
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProperties;