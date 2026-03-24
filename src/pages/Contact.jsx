import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      console.log("Form data:", formData);
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => setSubmitted(false), 3000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f9f7f5] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-gray-500 uppercase mb-3">
            Collaboration
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-playfair">
            Let’s work{" "}
            <span className="font-playfair italic text-red-700">
              together !
            </span>
          </h1>
          <p className="text-gray-600 mt-4 max-w-xl mx-auto leading-relaxed">
            Whether it’s research, development, or teaching projects, I’m open
            to meaningful collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Why collaborate?
              </h2>
              <p className="text-gray-600 leading-relaxed">
                I focus on building impactful solutions combining research,
                development, and education. Let’s create something valuable
                together.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
                <h3 className="font-semibold text-red-600">Research</h3>
                <p className="text-gray-600 text-sm">
                  Academic and applied research collaborations.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
                <h3 className="font-semibold text-red-600">Development</h3>
                <p className="text-gray-600 text-sm">
                  Web apps, tools, and scalable systems.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
                <h3 className="font-semibold text-red-600">Teaching</h3>
                <p className="text-gray-600 text-sm">
                  Workshops, courses, and mentoring.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Send a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full border p-3 rounded focus:outline-none focus:border-red-600"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                required
                className="w-full border p-3 rounded focus:outline-none focus:border-red-600"
              />

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="w-full border p-3 rounded focus:outline-none focus:border-red-600"
              />

              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
                required
                className="w-full border p-3 rounded focus:outline-none focus:border-red-600"
              />

              <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center items-center gap-2 bg-red-600 text-white py-3 rounded-lg font-medium transition ${
                  loading ? "opacity-70 cursor-not-allowed" : "hover:bg-red-700"
                }`}
              >
                {loading && (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                )}
                {loading ? "Sending..." : "Send message"}
              </button>

              {submitted && (
                <p className="text-green-600 font-medium mt-2 text-center">
                  ✅ Your message has been sent!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
