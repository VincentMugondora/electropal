import { Link, useLocation } from "react-router";
import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { useState } from "react";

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
    <nav className="sticky top-0 z-50 bg-[#ececec] py-4">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-full bg-[#dccdbd] px-4 py-3 md:px-8 md:py-4">
          <div className="flex items-center gap-3 md:gap-6">
            {/* Logo */}
            <Link to="/" className="flex shrink-0 items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ca7545] md:h-9 md:w-9">
                <span className="font-bold text-white">E</span>
              </div>
              <span className="text-xl font-bold text-[#3f3b38]">Electropal</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden flex-1 justify-center md:flex">
              <div className="flex items-center gap-10">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-[15px] transition-colors ${
                      location.pathname === link.path
                        ? "text-[#ca7545]"
                        : "text-[#4c4844] hover:text-[#ca7545]"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop Icons */}
            <div className="ml-auto hidden items-center gap-2 rounded-full bg-[#ca7545] p-1.5 md:flex">
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#ca7545] transition-colors hover:bg-[#f5ede7]"
                aria-label="Search"
              >
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#ca7545] transition-colors hover:bg-[#f5ede7]"
                aria-label="User account"
              >
                <User className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-[#ca7545] transition-colors hover:bg-[#f5ede7]"
                aria-label="Cart"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-[#3f3b38] text-[10px] text-white">
                  0
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="ml-auto grid h-9 w-9 place-items-center rounded-full bg-[#ca7545] text-white md:hidden"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-3 max-w-[1320px] px-4 sm:px-6 lg:px-8 md:hidden">
          <div className="rounded-2xl bg-[#dccdbd] px-4 py-4">
            <div className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                    location.pathname === link.path
                      ? "bg-[#ca7545] text-white"
                      : "text-[#4c4844] hover:bg-[#e9ddcf]"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-[#cdbdaa] pt-4">
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#ca7545]"
                aria-label="Search"
              >
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#ca7545]"
                aria-label="User account"
              >
                <User className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-[#ca7545]"
                aria-label="Cart"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-[#3f3b38] text-[10px] text-white">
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
