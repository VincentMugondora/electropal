import { Link } from "react-router";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-[#0072CE] flex items-center justify-center rounded">
                <span className="text-white font-bold">E</span>
              </div>
              <span className="text-xl font-bold">Electropal</span>
            </div>
            <p className="text-gray-400 mb-4">
              Powering Zimbabwe's Future with Smart Electrical Solutions.
              Affordable, reliable, high-quality electronics.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-8 h-8 bg-[#0072CE] rounded-full flex items-center justify-center hover:bg-[#005ba3] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[#0072CE] rounded-full flex items-center justify-center hover:bg-[#005ba3] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[#0072CE] rounded-full flex items-center justify-center hover:bg-[#005ba3] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  Solar & Power
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  Lighting
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  Home Appliances
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-[#0072CE] transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>123 Samora Machel Ave, Harare, Zimbabwe</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+263 24 123 4567</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@electropal.co.zw</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Electropal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
