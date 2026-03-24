import { useState } from "react";
import Sidebar from "./Sidebar";

const articles = [
  {
    id: 1,
    title: "Join me at HEI",
    date: "March 8, 2026",
    excerpt:
      "Since 2021, I have been a part of HEI – Haute École d'Informatique, from the ground up, and unitil its evolution, struggles, and first students, I have been there, and it was a lot of fun.",
    tags: ["education", "HEI"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 2,
    title: "Teaching Database the Right Way",
    date: "January 12, 2026",
    excerpt:
      "Too many students jump directly into ORMs without understanding relational thinking. In my courses, we start with normalization, constraints, and real SQL joins before touching any abstraction layer. Strong foundations create confident engineers.",
    tags: ["database", "SQL", "education"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 3,
    title: "Why Git Is a Survival Skill",
    date: "February 3, 2026",
    excerpt:
      "Version control is not optional. I teach Git before advanced frameworks because collaboration, clean commit history, and conflict resolution are what make or break real-world software projects.",
    tags: ["git", "software-engineering", "education"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 4,
    title: "Building a Secure Exam Platform",
    date: "March 19, 2026",
    excerpt:
      "Designing a live exam platform with strict tab-focus control and paste restrictions pushed me to combine pedagogy and engineering. Fair assessment requires both technical precision and educational clarity.",
    tags: ["security", "typescript", "assessment"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 5,
    title: "Operating Systems: From Theory to Practice",
    date: "April 28, 2026",
    excerpt:
      "Processes, threads, memory management - these concepts only make sense when students experiment with them. I prioritize simulations and real concurrency problems to make operating systems tangible.",
    tags: ["operating-systems", "computer-science", "education"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 6,
    title: "Spring Boot Beyond CRUD",
    date: "May 27, 2026",
    excerpt:
      "Teaching Spring Boot is not about generating controllers. It is about architecture; layered design, validation, security, JPA relationships, and writing backend systems that remain maintainable years later.",
    tags: ["spring-boot", "Java", "backend"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 7,
    title: "Technical English Is A Career Lever",
    date: "July 14, 2026",
    excerpt:
      "Reading documentation, writing clear README files, and communicating ideas internationally are critical skills for developers. Integrating technical English into IT training unlocks global opportunities.",
    tags: ["english", "career", "education"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 8,
    title: "SEO for Engineers",
    date: "September 2, 2026",
    excerpt:
      "SEO is not just marketing. It is structured HTML, accessibility, performance optimization, and semantic clarity. Developers who understand search engines build better web applications.",
    tags: ["seo", "web-development", "performance"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
  {
    id: 9,
    title: "Narrative-Driven Programming Exercises",
    date: "November 18, 2026",
    excerpt:
      "I design algorithm problems with storytelling elements while keeping strict technical constraints. Students engage more deeply, and still practice loops, accumulators, edge cases, and structured thinking.",
    tags: ["algorithms", "pedagogy", "education"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80",
  },
];

function Header() {
  const colors = {
    red: "#b91c1c",
    redDark: "#991b1b",
    redHover: "#7f1d1d",
    bgWarm: "#f9f6f1",
    bgWhite: "#ffffff",
    textDark: "#1a1a1a",
    textMuted: "#78716c",
    textLight: "#a8a29e",
    border: "#e5e0d8",
    borderLight: "#f0ece4",
  };

  return (
    <header
      className="shadow-sm py-8 sm:py-10 md:py-12 mb-6 sm:mb-8"
      style={{ backgroundColor: colors.bgWarm }}
    >
      <div className="max-w-6xl mx-auto text-center px-4 sm:px-6">
        <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
          <div
            className="w-6 sm:w-8 h-0.5"
            style={{ backgroundColor: colors.red }}
          />
          <span
            className="text-[10px] sm:text-xs uppercase tracking-widest"
            style={{ color: colors.textMuted }}
          >
            Writing
          </span>
          <div
            className="w-6 sm:w-8 h-0.5"
            style={{ backgroundColor: colors.red }}
          />
        </div>

        <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
          <span style={{ color: colors.textDark }}>The </span>
          <span className="font-playfair" style={{ color: colors.red }}>
            blog
          </span>
        </h1>

        <p
          className="text-sm sm:text-base max-w-lg mx-auto px-2"
          style={{ color: colors.textMuted }}
        >
          Thoughts on teaching, software engineering, languages, and everything
          in between.
        </p>
      </div>
    </header>
  );
}
function ArticleCard({ article }) {
  const imageUrl =
    article.img ||
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200&q=80";

  return (
    <div className="flex flex-col sm:flex-row py-4  border-b border-gray-200 shadow-amber-100">
      <div className="w-full sm:w-40 h-40 sm:h-45 shrink-0 overflow-hidden rounded-xl">
        <img
          src={imageUrl}
          alt={article.title}
          className="w-full h-full  object-cover"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/200x150?text=Blog+Image";
          }}
        />
      </div>

      <div className="flex-1 sm:pl-4 mt-3 sm:mt-0">
        <h2 className="text-lg sm:text-xl font-bold text-[#b91c1c] hover:underline cursor-pointer  mb-1">
          {article.title}
        </h2>
        <p className="text-sm sm:text-sm text-gray-500 mb-2  ">
          {article.date}
        </p>
        <p className="text-[10px] sm:text-sm text-gray-700 mb-3  leading-relaxed">
          {article.excerpt}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {article.tags.map(
            (tag) =>
              tag && (
                <span
                  key={tag}
                  className="bg-[#2cbdfb] text-[#ffffff] text-[12px] sm:text-md px-2 sm:px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ),
          )}
        </div>
      </div>
    </div>
  );
}

function BlogList({ articles }) {
  return (
    <div>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

function Pagination({ page, setPage }) {
  const totalPages = Math.ceil(articles.length / 5);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-6 sm:mt-8">
      <button
        onClick={() => {
          if (page > 1) {
            setPage(page - 1);
          }
        }}
        className="bg-gray-200 px-3 sm:px-4 py-2 text-sm sm:text-base rounded hover:bg-gray-300 disabled:opacity-50 transition-colors"
        disabled={page === 1}
      >
        ← Prev
      </button>

      <div className="flex flex-wrap gap-2">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => setPage(i + 1)}
            className={`
              px-3 sm:px-4 py-2 text-sm sm:text-base rounded transition-colors
              ${page === i + 1 ? "bg-red-600 text-white" : "bg-gray-200 hover:bg-gray-300"}
            `}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <button
        onClick={() => {
          if (page < totalPages) {
            setPage(page + 1);
          }
        }}
        className="bg-gray-200 px-3 sm:px-4 py-2 text-sm sm:text-base rounded hover:bg-gray-300 disabled:opacity-50 transition-colors"
        disabled={page === totalPages}
      >
        Next →
      </button>
    </div>
  );
}

function SidebarTitle({ children }) {
  return (
    <div className="flex items-center gap-2 mb-3 sm:mb-4">
      <div className="w-5 h-0.5 bg-red-700"></div>
      <h3 className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-500">
        {children}
      </h3>
    </div>
  );
}

import { Link } from "react-router-dom";
function CTASection() {
  return (
    <section className="bg-[#b91c1c] py-8 sm:py-14 md:py-16 px-4 sm:px-6 text-center ">
      <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
        Want to go deeper?
      </h2>

      <p className="text-red-200 text-sm sm:text-base max-w-sm mx-auto mb-6 sm:mb-8 leading-relaxed px-2">
        Explore the courses or get in touch for a consultation.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
        <Link
          to="/courses"
          className=" inline-block sm:w-auto bg-white text-red-700 font-semibold text-xs sm:text-sm tracking-widest uppercase px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:bg-red-50 transition-colors duration-200 shadow-md hover:shadow-lg text-center"
        >
          BROWSE COURSES
        </Link>
        <Link
          to="/contact"
          className=" inline-block sm:w-auto border-2 border-white text-white font-semibold text-xs sm:text-sm tracking-widest uppercase px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:bg-white hover:text-red-700 transition-colors duration-200"
        >
          COLLABORATE
        </Link>
      </div>
    </section>
  );
}

export default function Blog() {
  const [page, setPage] = useState(1);
  const articlesParPage = 5;
  const debut = (page - 1) * articlesParPage;
  const fin = debut + articlesParPage;
  const articlesAffiches = articles.slice(debut, fin);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10 md:pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <BlogList articles={articlesAffiches} />
            <Pagination page={page} setPage={setPage} />
          </div>

          <Sidebar />
        </div>
      </main>

      <CTASection />
    </div>
  );
}
