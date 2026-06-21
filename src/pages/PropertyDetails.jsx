import { useParams } from "react-router-dom";
import {
  BedDouble,
  Bath,
  MapPin,
  Building2,
} from "lucide-react";

import { properties } from "../data/properties";

const PropertyDetails = () => {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-3xl font-bold">
          Property Not Found
        </h2>
      </div>
    );
  }

  return (
    <div className="pt-24">

      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">

          <span className="bg-amber-500 text-white px-4 py-2 rounded-full text-sm">
            {property.type}
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-6">
            {property.title}
          </h1>

          <div className="flex items-center gap-2 mt-4 text-slate-300">
            <MapPin size={18} />
            {property.location}
          </div>

        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-5 md:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">

          {/* Left */}
          <div className="lg:col-span-2">

            {/* Main Image */}
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
            />

            {/* Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

              {property.gallery?.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt=""
                  className="h-32 w-full object-cover rounded-2xl shadow-md"
                />
              ))}

            </div>

            {/* Description */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Property Overview
              </h2>

              <p className="text-slate-600 leading-relaxed">
                {property.description}
              </p>

            </div>

            {/* Features */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Property Features
              </h2>

              <div className="grid md:grid-cols-3 gap-5">

                <div className="bg-slate-50 rounded-2xl p-5">
                  <BedDouble
                    className="text-amber-500 mb-3"
                    size={30}
                  />

                  <h4 className="font-semibold">
                    Bedrooms
                  </h4>

                  <p className="text-slate-500">
                    {property.bedrooms}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5">
                  <Bath
                    className="text-amber-500 mb-3"
                    size={30}
                  />

                  <h4 className="font-semibold">
                    Bathrooms
                  </h4>

                  <p className="text-slate-500">
                    {property.bathrooms}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5">
                  <Building2
                    className="text-amber-500 mb-3"
                    size={30}
                  />

                  <h4 className="font-semibold">
                    Area
                  </h4>

                  <p className="text-slate-500">
                    {property.area}
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Right Sidebar */}
          <div>

            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-28">

              <h3 className="text-4xl font-bold text-amber-500">
                {property.price}
              </h3>

              <p className="text-slate-500 mt-2">
                Starting Price
              </p>

              <hr className="my-6" />

              <h4 className="text-xl font-semibold mb-5">
                Interested In This Property?
              </h4>

              <form className="space-y-4">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-xl font-medium transition"
                >
                  Request Information
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

export default PropertyDetails;