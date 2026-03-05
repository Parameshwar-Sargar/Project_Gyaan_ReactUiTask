import React from "react";
import { FaFacebookF, FaPinterestP, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#0e2235] text-gray-300 pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-8">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About Us", "Main Services", "Pricing", "Our Cases"].map((item, i) => (
                <li key={i} className="hover:text-white transition cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                "Search Engine Marketing",
                "Search Engine Optimisation",
                "Pay Per Click",
                "Social Media",
                "Technical SEO Audit",
              ].map((item, i) => (
                <li key={i} className="hover:text-white transition cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">Community</h3>
            <ul className="space-y-3">
              {["Our Product", "Documentation", "Our Services", "Company", "What We Do?"].map((item, i) => (
                <li key={i} className="hover:text-white transition cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-6">Get In Touch</h3>

            <p className="mb-2">8 800 2534 236</p>
            <p className="mb-6">email@yoursite.com</p>

            <div className="flex gap-5 text-lg">
              <FaXTwitter className="hover:text-white cursor-pointer transition" />
              <FaFacebookF className="hover:text-white cursor-pointer transition" />
              <FaPinterestP className="hover:text-white cursor-pointer transition" />
              <FaLinkedinIn className="hover:text-white cursor-pointer transition" />
            </div>
          </div>

        </div>

        {/* Newsletter Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-white font-semibold mb-4">
            Sign up now & get 15 off
          </h2>
          <p className="text-gray-400 mb-8">
            Be the first to know about our new arrivals and exclusive offers.
          </p>

          <div className="flex max-w-2xl mx-auto overflow-hidden rounded-full bg-[#1b3349]">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 bg-transparent px-6 py-4 outline-none text-white placeholder-gray-400"
            />
            <button className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-400 text-white font-semibold hover:opacity-90 transition">
              Sign up →
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          © 2026 — Ewebot by GT3Themes. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}