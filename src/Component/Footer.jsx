"use client";

import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">RentVerse</h2>
          <p className="text-gray-400">
            Your trusted platform to find quality and verified rental homes with ease.
          </p>

          <div className="flex gap-4 mt-5">
            <Facebook className="w-6 h-6 hover:text-white cursor-pointer" />
            <Instagram className="w-6 h-6 hover:text-white cursor-pointer" />
            <Twitter className="w-6 h-6 hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Available Houses</li>
            <li className="hover:text-white cursor-pointer">Post a House</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-3">
            <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">FAQ</li>
            <li className="hover:text-white cursor-pointer">Help Center</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>

          <div className="flex items-center gap-3 mb-3">
            <MapPin className="w-5 h-5" />
            <p>Dhaka, Bangladesh</p>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <Phone className="w-5 h-5" />
            <p>+880 1234-567890</p>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5" />
            <p>support@rentverse.com</p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 mt-10 pt-5 border-t border-gray-700">
        © {new Date().getFullYear()} <span className="text-white font-semibold">RentVerse</span>. All rights reserved.
      </div>
    </footer>
  );
}
