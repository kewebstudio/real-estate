import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <section className="relative z-20 -mt-16 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">

        <div className="bg-white rounded-3xl shadow-2xl p-5 md:p-7">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-slate-500 mb-2">
                Location
              </label>

              <input
                type="text"
                placeholder="Enter location"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-slate-500 mb-2">
                Property Type
              </label>

              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option>All Types</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Commercial</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-slate-500 mb-2">
                Budget
              </label>

              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option>Any Budget</option>
                <option>₹50L - ₹1Cr</option>
                <option>₹1Cr - ₹2Cr</option>
                <option>₹2Cr+</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-medium text-slate-500 mb-2">
                Bedrooms
              </label>

              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option>Any</option>
                <option>1 Bedroom</option>
                <option>2 Bedrooms</option>
                <option>3 Bedrooms</option>
                <option>4+ Bedrooms</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-xl py-3 flex items-center justify-center gap-2 transition duration-300">
                <Search size={18} />
                Search Property
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default SearchBar;