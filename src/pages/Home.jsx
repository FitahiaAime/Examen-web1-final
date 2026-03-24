import React from "react";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import profileImage from "../assets/profileImage.jpg";
import { course } from "../data/coursesData";
import { homeCourses } from "../data/coursesData";

import { Link } from "react-router-dom";

console.log("homeCourses:", homeCourses);
console.log("course:", course);

export default function Home() {
  return (
    <div className="w-full scroll-smooth">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center md:justify-between min-h-screen">
          <section className="md:w-1/2 text-center md:text-left md:pl-8 lg:pl-16">
            <div className="flex items-center justify-center md:justify-start space-x-4 mb-4">
              <div className="w-14 h-0.5 bg-[#b91c1c]"></div>
              <p className="text-[#b91c1c] uppercase text-xs tracking-[0.3em] font-semibold">
                PORTFOLIO & SERVICES
              </p>
            </div>

            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl mb-3 leading-tight">
              Tokimahery{" "}
              <span
                className="
  font-playfair 
  text-[4.80rem] 
  font-medium 
  italic 
  tracking-[-0.05em] 
  text-[#C21111] 
  leading-none 
  antialiased 
  inline-block 
  select-none
"
              >
                Ramarozaka
              </span>
            </h1>

            <p className="uppercase text-[11px] tracking-[0.2em] text-[#78716c] mb-5">
              CONSULTANT · TEACHER · DEVELOPER · TRANSLATOR · PHD
            </p>

            <p className="text-[#78716c] max-w-xl mb-8 text-base leading-relaxed">
              Bridging knowledge across disciplines — from cutting-edge software
              development to academic research and multilingual expertise.
            </p>

            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-5 justify-center md:justify-start mb-7">
              <Link
                to="/courses"
                onClick={() => window.scrollTo(0, 0)}
                className="bg-[#b91c1c] text-white px-9 py-4 rounded text-md  tracking-widest shadow-lg hover:bg-[#a51b1b] transition font-medium inline-block text-center"
              >
                Book a course
              </Link>

              <a
                href="#about"
                className="border border-[#e5e0d8] px-8 py-3.5 rounded text-md  tracking-widest font-semibold shadow-md hover:shadow-lg hover:border-black transition inline-flex items-center justify-center"
              >
                About me
              </a>
            </div>

            <div className="mb-5 flex flex-col items-center md:items-start">
              <Link
                to="/contact"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <p className="text-[#d71e1e] font-semibold text-[11px] sm:text-xs md:text-sm cursor-pointer flex items-center gap-2 hover:text-[#c84545] group transition-all duration-300 tracking-wider text-center md:text-left">
                  ASK FOR A COLLABORATION
                  <span className="text-lg transform group-hover:translate-x-2 transition-transform duration-300">
                    →
                  </span>
                </p>
              </Link>

              <div className="w-32 sm:w-40 md:w-50 h-px bg-[#b91c1c] group-hover:bg-[#e03a3a] transition-all duration-300 mt-1"></div>
            </div>

            <div className="flex space-x-7 justify-center md:justify-start text-[#a8a29e] text-xl">
              <FaFacebookF className="hover:text-[#b91c1c] cursor-pointer transition transform hover:-translate-y-1" />
              <FaYoutube className="hover:text-[#b91c1c] cursor-pointer transition transform hover:-translate-y-1" />
              <FaInstagram className="hover:text-[#b91c1c] cursor-pointer transition transform hover:-translate-y-1" />
              <FaLinkedin className="hover:text-[#b91c1c] cursor-pointer transition transform hover:-translate-y-1" />
            </div>
          </section>

          <section className="md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0 relative px-4 sm:px-0">
            <div className="absolute w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 border border-[#b91c1c]/20 rounded-full animate-pulse"></div>

            <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full border-4 border-[#b91c1c] shadow-2xl overflow-hidden hover:scale-105 transition">
              <img
                src={profileImage}
                alt="Tokimahery"
                className="w-full h-full object-cover"
              />
            </div>
          </section>
        </div>
      </div>

      <section id="about" className="w-full py-16 scroll-mt-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start gap-10">
            <div className="md:w-1/2">
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-0.5 bg-[#b91c1c]"></div>
                <p className="text-[#78716c] uppercase text-xs tracking-[0.3em] font-semibold">
                  WHO I AM
                </p>
              </div>
              <h2 className="font-playfair text-2xl md:text-5xl text-[#1a1a1a] font-bold">
                <div>About</div>
                <div className="text-[#1a1a1a] italic">me</div>
              </h2>
            </div>

            <div className="md:w-1/2 text-[#1a1a1a]">
              <p className="mb-6 text-md leading-relaxed">
                I am a PhD researcher studying complex systems through
                agent-based modeling and simulation. However, teaching is my
                ikigai; it is driven by a deep commitment to helping students
                grow beyond what they thought possible.
              </p>
              <p className="mb-10 text-md leading-relaxed">
                It is not an accessory to my work — it is its foundation and its
                energy. Research sharpens my thinking; the classroom gives it
                meaning. And as a developer, I turn ideas into clean, reliable
                software built to last.
              </p>

              <div className="w-full h-px bg-[#e5e0d8] mb-10"></div>

              <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4">
                <div className="text-center md:text-left">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#b91c1c] mb-1">
                    9
                  </h3>
                  <span className="text-[#78716c] text-sm tracking-wider">
                    YEARS EXPERIENCE
                  </span>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#b91c1c] mb-1">
                    800+
                  </h3>
                  <span className="text-[#78716c] text-sm tracking-wider">
                    STUDENTS TAUGHT
                  </span>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#b91c1c] mb-1">
                    20+
                  </h3>
                  <span className="text-[#78716c] text-sm tracking-wider">
                    TOPICS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f9f6f1] py-16 w-full">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-4 mb-3">
              <div className="w-12 h-0.5 bg-[#b91c1c]"></div>
              <p className="text-[#78716c] uppercase text-xs tracking-[0.3em] font-semibold">
                LEARNING
              </p>
              <div className="w-12 h-0.5 bg-[#b91c1c]"></div>
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl text-[#1a1a1a] font-bold">
              Courses <span className="italic">online</span>
              <br />
              and offline
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {homeCourses.map((course, index) => (
              <div
                key={index}
                className="bg-[#ffffff] p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300"
              >
                <div className="inline-block mb-4">
                  <span
                    className={`font-playfair font-bold text-white px-6 py-1 rounded-full ${
                      course.tag === "Development"
                        ? "bg-[#b91c1c]"
                        : "bg-[#1a1a1a]"
                    }`}
                  >
                    {course.tag}
                  </span>
                </div>
                <p className="text-[#1a1a1a] font-playfair text-lg mb-6 font-bold">
                  {course.title}
                </p>
                <div className="flex justify-between items-center mt-2 text-[#78716c] border-t border-[#e5e0d8] pt-6">
                  <span className="text-base">{course.mode}</span>
                  <span className="text-base">{course.duration}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/courses"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center justify-center gap-2 text-[#b91c1c] hover:text-[#c84545] font-semibold transition relative group"
            >
              VIEW ALL COURSES
              <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                →
              </span>
              <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-[#b91c1c] group-hover:bg-[#c84545] transition"></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-0.5 bg-[#b91c1c]"></div>
              <p className="text-gray-900 uppercase text-xs tracking-[0.3em] font-semibold">
                BACKGROUND
              </p>
            </div>
            <h2 className="font-playfair text-5xl md:text-6xl text-gray-900 font-bold">
              Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-12">
              <div className="relative pl-6 group">
                <span className="absolute left-0 top-0 h-40 w-0.5 bg-gray-300 group-hover:bg-[#b91c1c] transition-colors duration-300"></span>
                <span className="text-[#b91c1c] text-sm font-bold tracking-[0.2em] block mb-3">
                  2026 – PRESENT
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Consultant
                </h3>
                <p className="text-gray-500 text-xs font-semibold tracking-wider mb-4">
                  INDEPENDENT
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Advising, teaching, and developing scalable solutions.
                </p>
              </div>
              <div className="relative pl-6 group">
                <span className="absolute left-0 -top-5 h-37 w-0.5 bg-gray-300 group-hover:bg-[#b91c1c] transition-colors duration-300"></span>
                <span className="text-[#b91c1c] text-sm font-bold tracking-[0.2em] block mb-3">
                  2024
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  PhD in Computer Science
                </h3>
                <p className="text-gray-500 text-xs font-semibold tracking-wider mb-4">
                  UNIVERSITÉ DE FIANARANTSOA
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Accounting for norms in agent-based modeling.
                </p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="relative pl-6 group">
                <span className="absolute left-0 top-0 h-40 w-0.5 bg-gray-300 group-hover:bg-[#b91c1c] transition-colors duration-300"></span>
                <span className="text-[#b91c1c] text-sm font-bold tracking-[0.2em] block mb-3">
                  2021 – 2026
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Study Coordinator | Back-end developer
                </h3>
                <p className="text-gray-500 text-xs font-semibold tracking-wider mb-4">
                  HEI MADAGASCAR
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Responsible of studies, permanent teacher and developer.
                </p>
              </div>
              <div className="relative pl-6 group">
                <span className="absolute left-0 -top-5 h-37 w-0.5 bg-gray-300 group-hover:bg-[#991b1b] transition-colors duration-300"></span>
                <span className="text-[#b91c1c] text-sm font-bold tracking-[0.2em] block mb-3">
                  2017 – 2020
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Teacher
                </h3>
                <p className="text-gray-500 text-xs font-semibold tracking-wider mb-4">
                  ESMA, ANTANANARIVO
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Taught over 14 different topics from first years to Master
                  degree.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#b91c1c] py-20 text-center text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-playfair text-4xl md:text-5xl mb-4">
              Ready to collaborate?
            </h2>
            <p className="text-sm md:text-base text-[#f0ece4] mb-8">
              Whether you're looking for a course, a consultation, or a
              translation — let's talk.
            </p>
            <Link
              to="/contact"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block border border-white px-8 py-3 rounded-full text-sm tracking-widest uppercase hover:bg-white hover:text-[#b91c1c] transition duration-300"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
