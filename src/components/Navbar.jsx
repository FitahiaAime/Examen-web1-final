import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingBasket } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { HiMenu } from "react-icons/hi";
import logo from "../assets/logo.png";

export default function Navbar({ cartCount, setCartOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#b91c1c] text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-3">
          <a href="/">
            <img src={logo} alt="consultant logo" className="w-45 mt-1" />
          </a>
        </div>

        <div className="hidden md:flex items-center space-x-10 text-xs tracking-[0.25em] font-semibold">
          <Link to="/" className="relative group">
            HOME
            <span className="absolute left-1/2 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </Link>

          <Link to="/blog" className="relative group">
            BLOG
            <span className="absolute left-1/2 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </Link>

          <Link to="/courses" className="relative group">
            COURSES
            <span className="absolute left-1/2 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </Link>

          <Link to="/testimonials" className="relative group">
            TESTIMONIALS
            <span className="absolute left-1/2 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </Link>

          <Link to="/research" className="relative group">
            RESEARCH
            <span className="absolute left-1/2 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
          </Link>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center border-b border-white/30 pb-1">
            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent text-xs placeholder:text-white/60 outline-none w-32"
            />
            <FiSearch className="text-white/70 ml-1" />
          </div>

          <div
            onClick={() => setCartOpen(true)}
            className="relative bg-white text-[#b91c1c] p-2 sm:p-2.5 rounded-full cursor-pointer hover:scale-110 transition"
          >
            <FaShoppingBasket className="text-sm sm:text-base" />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#b91c1c] text-white text-[10px] px-1.5 rounded-full">
                {cartCount}
              </span>
            )}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl"
          >
            <HiMenu />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#b91c1c] border-t border-white/20">
          <div className="flex flex-col items-center py-4 space-y-4 text-sm">
            <Link to="/">Home</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/testimonials">Testimonials</Link>
            <Link to="/research">Research</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
