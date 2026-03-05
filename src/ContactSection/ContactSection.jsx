import React from "react";

export default function ContactSection() {
  return (
    <section className="bg-[#f4f6fb] py-28">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div>
          <div className="w-10 h-10 border-2 border-purple-400 rounded-md mb-6"></div>

          <h2 className="text-5xl font-bold leading-tight mb-6 bg-gradient-to-r from-purple-600 to-pink-400 bg-clip-text text-transparent">
            Want to WOW Your Customers
          </h2>

          <div className="w-16 h-[3px] bg-purple-500 mb-8"></div>

          <p className="text-gray-500 mb-4">
            Call us for fast support to this number.
          </p>

          <h3 className="text-4xl font-bold text-[#1a1b3a]">
            800 2563 123
          </h3>
        </div>

        {/* RIGHT SIDE FORM */}
        <form className="space-y-10">

          <div className="grid md:grid-cols-2 gap-10">

            <div>
              <input
                type="text"
                placeholder="Your Name*"
                className="w-full bg-transparent border-b border-gray-300 focus:border-purple-500 outline-none py-2 transition"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email*"
                className="w-full bg-transparent border-b border-gray-300 focus:border-purple-500 outline-none py-2 transition"
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Phone"
                className="w-full bg-transparent border-b border-gray-300 focus:border-purple-500 outline-none py-2 transition"
              />
            </div>

            <div>
              <input
                type="text"
                placeholder="Website*"
                className="w-full bg-transparent border-b border-gray-300 focus:border-purple-500 outline-none py-2 transition"
              />
            </div>

          </div>

          <div>
            <textarea
              rows="3"
              placeholder="Message"
              className="w-full bg-transparent border-b border-gray-300 focus:border-purple-500 outline-none py-2 transition resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="px-10 py-4 border-2 border-purple-500 rounded-full text-purple-600 font-semibold hover:bg-purple-600 hover:text-white transition duration-300"
          >
            SEND MESSAGE
          </button>

        </form>

      </div>
    </section>
  );
}