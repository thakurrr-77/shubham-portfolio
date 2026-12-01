// src/pages/Contact.jsx
import React, { useState } from "react";
import emailjs from "emailjs-com";
import { CheckCircle } from "lucide-react"; // for tick icon

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(""); // success or error message
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    // Replace with your EmailJS credentials
    emailjs
      .send(
        "service_atj5ndi", // e.g. service_xxx
        "template_skuxgeh", // e.g. template_xxx
        form,
        "YKTTI0aFfoE3-C0Xs" // e.g. Ht6abcdEfgh123
      )
      .then(
        (result) => {
          console.log("Email sent:", result.text);
          setStatus("success");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("Error sending email:", error.text);
          setStatus("error");
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16 overflow-x-hidden box-border"
    >
      {/* Main Heading */}
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1F2937] text-center mb-8 sm:mb-12">
        Contact Me
      </h2>

      {/* Container Wrapper */}
      <div className="flex flex-col lg:flex-row w-full max-w-6xl gap-10 box-border">
        {/* Left Container */}
        <div className="flex flex-col w-full lg:w-1/2 rounded-3xl backdrop-blur-md bg-white/20 p-8 sm:p-10 shadow-md box-border">
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-[#4A90E2]">
              Get in Touch
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-[#4A90E2] mb-1">
                Email
              </h4>
              <p className="text-gray-700 break-words">
                mdshahid.mds25@gmail.com
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-[#4A90E2] mb-1">
                Phone
              </h4>
              <p className="text-gray-700">+91 86606 33473</p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-[#4A90E2] mb-1">
                Location
              </h4>
              <p className="text-gray-700">Bangalore, India</p>
            </div>
          </div>
        </div>

        {/* Right Container */}
        <div className="flex flex-col w-full lg:w-1/2 rounded-3xl backdrop-blur-md bg-white/20 p-8 sm:p-10 shadow-md box-border">
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-[#4A90E2]">
              Send me a Message
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white/40 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-[#4A90E2] transition box-border"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white/40 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-[#4A90E2] transition box-border"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows="6"
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 bg-white/40 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-[#4A90E2] transition resize-none box-border"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-3 rounded-2xl border-2 font-semibold transition ${
                loading
                  ? "border-gray-400 text-gray-400 cursor-not-allowed"
                  : "border-[#4A90E2] text-[#4A90E2] hover:bg-[#4A90E2] hover:text-white"
              }`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Success or Error Message */}
          {status === "success" && (
            <div className="flex items-center gap-2 mt-4 text-green-600 font-medium">
              <CheckCircle size={20} />
              Message sent successfully!
            </div>
          )}
          {status === "error" && (
            <p className="mt-4 text-red-600 font-medium">
              Failed to send message. Please try again later.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
