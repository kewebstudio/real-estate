import { useState } from "react";
import { Link } from "react-router-dom";
import { properties } from "../data/properties";
import {
  MapPin,
  Bed,
  Bath,
  ArrowRight,
} from "lucide-react";

const Properties = () => {
  const [filter, setFilter] = useState("All");

  const filteredProperties =
    filter === "All"
      ? properties
      : properties.filter(
          (property) => property.type === filter
        );

  return (
    <>
      {/* Hero Section */}
      <section className="bg-slate-900 text-white pt-28 md:pt-36 pb-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto text-center">

          <span className="text-amber-400 uppercase tracking-[4px] font-medium">
            Premium Listings
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-5 leading-tight">
            Explore Our
            <span className="text-amber-400">
              {" "}Properties
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-slate-300 mt-6 text-base md:text-lg">
            Discover luxury apartments, premium villas, and
            commercial spaces in the most sought-after locations.
          </p>

        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-10 px-5 md:px-10 bg-slate-50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">

          {[
            "All",
            "Apartment",
            "Villa",
            "Commercial",
          ].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-5 md:px-6 py-3 rounded-full font-medium transition ${
                filter === type
                  ? "bg-amber-500 text-white shadow-lg"
                  : "bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {type}
            </button>
          ))}

        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
              >

                {/* Property Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-64 md:h-72 object-cover group-hover:scale-110 transition duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-amber-500 text-white px-4 py-1 rounded-full text-sm">
                    {property.type}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">

                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
                    {property.title}
                  </h3>

                  <div className="flex items-center gap-2 text-slate-500 mb-4">
                    <MapPin size={18} />
                    <span>{property.location}</span>
                  </div>

                  <div className="flex justify-between items-center border-y border-slate-100 py-4 mb-4">

                    <div className="flex items-center gap-2 text-slate-600">
                      <Bed size={18} />
                      <span>{property.bedrooms}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600">
                      <Bath size={18} />
                      <span>{property.bathrooms}</span>
                    </div>

                    <span className="text-slate-600 text-sm">
                      {property.area}
                    </span>

                  </div>

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-slate-400 text-sm">
                        Starting From
                      </p>

                      <h4 className="text-xl md:text-2xl font-bold text-amber-500">
                        {property.price}
                      </h4>
                    </div>

                    <Link
                      to={`/property/${property.id}`}
                      className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-amber-500 transition"
                    >
                      <ArrowRight size={20} />
                    </Link>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>
    </>
  );
};

export default Properties;