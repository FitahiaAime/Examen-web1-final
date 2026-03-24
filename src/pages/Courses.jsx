import { useState } from "react";
import { course } from "../data/coursesData";
import { Link } from "react-router-dom";

export default function Courses({ addToCart }) {
  const [language, setLanguage] = useState("");
  const [technology, setTechnology] = useState("");
  const [level, setLevel] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(300000);
  const [search, setSearch] = useState("");

  const filteredCourses = course.filter((c) => {
    return (
      (language === "" || c.language === language) &&
      (technology === "" || c.technology === technology) &&
      (level === "" || c.level === level) &&
      c.price >= minPrice &&
      c.price <= maxPrice &&
      c.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  const clearFilters = () => {
    setLanguage("");
    setTechnology("");
    setLevel("");
    setMinPrice(0);
    setMaxPrice(300000);
    setSearch("");
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen ">
      <section className="bg-[#f9f6f1] py-18 w-full shadow-sm">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-12 h-0.5 bg-[#b91c1c]"></div>
            <p className="text-[#78716c] uppercase text-xs tracking-[0.3em] font-semibold">
              LEARNING
            </p>
            <div className="w-12 h-0.5 bg-[#b91c1c]"></div>
          </div>
          <h2 className="text-5xl font-bold mt-3 font-playfair text-[#1a1a1a]">
            All <span className="text-[#b91c1c]">courses</span>
          </h2>
          <p className="text-[#78716c] mt-4 max-w-2xl mx-auto">
            Online and offline courses across development, translation, and
            research. Find the course that fits your level and goals.
          </p>
        </div>
      </section>

      <section className="py-12 w-full">
        <div className="container mx-auto px-6">
          <div className="bg-gray-100 p-6 rounded-xl shadow mb-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-start">
            <div className="flex flex-col">
              <p className="text-base font-semibold text-gray-500 text-center mb-1">
                LANGUAGE
              </p>
              <div className="flex justify-center">
                <button
                  className={`px-3 py-1.5 rounded flex items-center gap-1 ${language === "MG" ? "bg-gray-100" : "hover:bg-gray-100"}`}
                  onClick={() => setLanguage("MG")}
                  title="Malagasy (SVG)"
                >
                  <img
                    src="https://flagcdn.com/mg.svg"
                    alt="MG"
                    className={`w-6 h-5 transition duration-300 ${language === "MG" ? "opacity-100 blur-0 scale-110" : "opacity-80 blur-[0.8px] hover:blur-0 hover:opacity-100 hover:scale-105"}`}
                  />
                </button>
                <button
                  className={`px-3 py-1.5 rounded flex items-center gap-1 ${language === "FR" ? "bg-gray-100 " : "hover:bg-gray-100"}`}
                  onClick={() => setLanguage("FR")}
                  title="Français (SVG)"
                >
                  <img
                    src="https://flagcdn.com/fr.svg"
                    alt="FR"
                    className={`w-5 h-5 transition duration-300 ${language === "FR" ? "opacity-100 blur-0 scale-110" : "opacity-80 blur-[0.8px] hover:blur-0 hover:opacity-100 hover:scale-105"}`}
                  />
                </button>
                <button
                  className={`px-3 py-1.5 rounded flex items-center gap-1 ${language === "EN" ? "bg-gray-100" : "hover:bg-gray-100"}`}
                  onClick={() => setLanguage("EN")}
                  title="English (SVG)"
                >
                  <img
                    src="https://flagcdn.com/us.svg"
                    alt="US"
                    className={`w-7 h-5 transition duration-300 ${language === "EN" ? "opacity-100 blur-0 scale-110" : "opacity-80 blur-[0.8px] hover:blur-0 hover:opacity-100 hover:scale-105"}`}
                  />
                </button>
              </div>
            </div>

            <div className="flex flex-col">
              <p className="text-base font-semibold text-gray-500 mb-1">
                TECHNOLOGY
              </p>
              <select
                value={technology}
                onChange={(e) => setTechnology(e.target.value)}
                className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100"
              >
                <option value="">All technologies</option>
                <option value="javascript">Javascript</option>
                <option value="java">Java</option>
                <option value="python">Python</option>
                <option value="php">PHP</option>
                <option value="sql">SQL</option>
                <option value="git">Git</option>
              </select>
            </div>

            <div className="flex flex-col">
              <p className="text-base font-semibold text-gray-500 mb-1">
                LEVEL
              </p>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100"
              >
                <option value="">All levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className="flex flex-col w-full">
              <div className="flex items-center justify-between w-full gap-2 mb-2">
                <p className="text-xs sm:text-base font-semibold text-[#78716c] whitespace-nowrap">
                  PRICE RANGE
                </p>
                <span className="text-xs sm:text-base font-semibold whitespace-nowrap text-[#b91c1c] text-right">
                  {minPrice.toLocaleString()} Ar – {maxPrice.toLocaleString()}{" "}
                  Ar
                </span>
              </div>

              <div className="w-full">
                <input
                  type="range"
                  min="0"
                  max="300000"
                  value={minPrice}
                  onChange={(e) =>
                    setMinPrice(Math.min(Number(e.target.value), maxPrice))
                  }
                  className="w-full accent-red-600 mb-1"
                  style={{ accentColor: "#b91c1c" }}
                />
                <input
                  type="range"
                  min="0"
                  max="300000"
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(Math.max(Number(e.target.value), minPrice))
                  }
                  className="w-full accent-red-600"
                  style={{ accentColor: "#b91c1c" }}
                />
              </div>

              <div className="flex justify-between mt-1">
                <span className="text-[10px] sm:text-xs text-[#a8a29e]">
                  0 Ar
                </span>
                <span className="text-[10px] sm:text-xs text-[#a8a29e]">
                  300,000 Ar
                </span>
              </div>
            </div>

            <div className="flex flex-col ps-4 sm:ps-4 md:ps-20">
              <p className="text-base font-semibold text-gray-500 mb-1">
                SEARCH
              </p>
              <input
                type="text"
                placeholder="Keywords..."
                className="border border-gray-300 p-2 rounded w-full sm:w-80 md:w-30 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 placeholder:text-sm placeholder:text-gray-400"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex items-end ps-4 sm:ps-8 md:ps-14 mt-4 sm:mt-6 md:mt-8">
              <button
                onClick={clearFilters}
                className="text-gray-500 hover:text-red-600 text-sm sm:text-base"
              >
                Clear All
              </button>
            </div>
          </div>

          <p className="mb-6 text-gray-500">
            {filteredCourses.length} courses found
          </p>

          {filteredCourses.length === 0 ? (
            <div className="py-32 text-center text-gray-400">
              <p className="italic text-lg mb-4">
                No courses match your filters.
              </p>
              <button
                onClick={clearFilters}
                className="text-red-600 font-medium hover:underline"
              >
                CLEAR FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {filteredCourses.slice(0, 9).map((c) => (
                <div
                  key={c.id}
                  className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
                >
                  <div className="relative h-52">
                    <img
                      src={c.image}
                      alt={c.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-white text-black text-xs px-2 py-1 rounded-full shadow">
                      {c.language?.toUpperCase() || "EN"}
                    </span>
                    <span className="absolute top-3 left-14 bg-black text-white text-xs px-2 py-1 rounded-full">
                      {c.technology}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-green-500 text-white text-xs px-3 py-1 rounded">
                      {c.level}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-red-700">
                      {c.title}
                    </h3>
                    <p className="text-gray-800 font-medium mt-1">
                      MGA {c.price.toLocaleString()}
                    </p>
                    <p className="text-gray-500 text-sm mt-2 line-clamp-3">
                      {c.description || "No description available."}
                    </p>
                    <div className="flex justify-center items-center gap-5 mt-4">
                      <button className="text-gray-600 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200">
                        Learn more
                      </button>
                      <button
                        onClick={() => addToCart(c)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                      >
                        Add to cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="w-full bg-[#b91c1c] py-18 text-white mt-12">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3 sm:mb-4 font-playfair">
            Not sure where to start?
          </h3>

          <p className="text-sm sm:text-base text-white/80 max-w-lg mx-auto mb-6 sm:mb-8 leading-relaxed px-2">
            Book a free discovery call and find the course that fits your goals
            and schedule.
          </p>

          <Link
            to="/contact"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-block border border-white text-white font-semibold text-xs sm:text-sm tracking-widest uppercase px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:bg-white hover:text-red-600 transition-colors duration-200"
          >
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
