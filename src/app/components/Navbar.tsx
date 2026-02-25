import { Link, useLocation } from "react-router";
import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#0072CE] flex items-center justify-center rounded">
              <span className="text-white font-bold">E</span>
            </div>
            <span className="text-xl font-bold text-[#0A0A0A]">Electropal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors ${
                  location.pathname === link.path
                    ? "text-[#0072CE]"
                    : "text-[#0A0A0A] hover:text-[#0072CE]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 hover:bg-[#F2F2F2] rounded-full transition-colors">
              <Search className="w-5 h-5 text-[#0A0A0A]" />
            </button>
            <button className="p-2 hover:bg-[#F2F2F2] rounded-full transition-colors">
              <User className="w-5 h-5 text-[#0A0A0A]" />
            </button>
            <button className="p-2 hover:bg-[#F2F2F2] rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5 text-[#0A0A0A]" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#0072CE] text-white text-xs flex items-center justify-center rounded-full">
                0
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#0A0A0A]" />
            ) : (
              <Menu className="w-6 h-6 text-[#0A0A0A]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E5E5] bg-white">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-2 transition-colors ${
                  location.pathname === link.path
                    ? "text-[#0072CE]"
                    : "text-[#0A0A0A]"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 pt-4 border-t border-[#E5E5E5]">
              <button className="p-2 hover:bg-[#F2F2F2] rounded-full">
                <Search className="w-5 h-5 text-[#0A0A0A]" />
              </button>
              <button className="p-2 hover:bg-[#F2F2F2] rounded-full">
                <User className="w-5 h-5 text-[#0A0A0A]" />
              </button>
              <button className="p-2 hover:bg-[#F2F2F2] rounded-full relative">
                <ShoppingCart className="w-5 h-5 text-[#0A0A0A]" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#0072CE] text-white text-xs flex items-center justify-center rounded-full">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
