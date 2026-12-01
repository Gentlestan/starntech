
import { useState } from "react";
import Link from "next/link";

export default function GadgetsNavbar() {
  const [open, setOpen] = useState(false);
  const [solarOpen, setSolarOpen] = useState(false);

  const closeMobileMenu = () => {
    setOpen(false);
    setSolarOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
        {/* LOGO */}
        <Link
          href="/gadgets"
          className="font-bold text-xl tracking-tight"
          onClick={closeMobileMenu}
        >
          <span className="text-gray-900">StarnTech</span>
          <span className="text-green-600 ml-1">Gadgets</span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link
            href="/gadgets"
            className="text-gray-800 hover:text-green-600 transition"
          >
            Home
          </Link>

          <Link
            href="/gadgets/smartwatches"
            className="text-gray-800 hover:text-green-600 transition"
          >
            Smartwatch
          </Link>

          <Link
            href="/gadgets/q16-wireless-earbuds"
            className="text-gray-800 hover:text-green-600 transition"
          >
            Earbuds
          </Link>

          {/* SOLAR DROPDOWN */}
          <div className="relative group">
            <button
              type="button"
              className="flex items-center gap-1 text-gray-800 hover:text-green-600 transition"
              aria-haspopup="true"
            >
              Solar
              <span className="text-xs">▼</span>
            </button>

            <div className="absolute left-0 top-full hidden group-hover:block group-focus-within:block pt-2 w-56">
              <div className="rounded-lg border border-gray-200 bg-white shadow-lg py-2">
                <Link
                  href="/gadgets/solar-solutions"
                  className="block px-4 py-3 text-gray-800 hover:bg-green-50 hover:text-green-700 transition"
                >
                  Solar Solutions
                  <span className="block text-xs text-gray-500 mt-1">
                    Solar cameras and rechargeable fans
                  </span>
                </Link>

                <Link
                  href="/gadgets/solar-products"
                  className="block px-4 py-3 text-gray-800 hover:bg-green-50 hover:text-green-700 transition"
                >
                  Solar Power Stations
                  <span className="block text-xs text-gray-500 mt-1">
                    Colar solar power stations
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden text-2xl text-gray-900"
          onClick={() => {
            setOpen(!open);
            setSolarOpen(false);
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 p-4 border-t bg-white font-medium">
          <Link
            href="/gadgets"
            className="text-gray-800 hover:text-green-600 transition"
            onClick={closeMobileMenu}
          >
            Home
          </Link>

          <Link
            href="/gadgets/smartwatches"
            className="text-gray-800 hover:text-green-600 transition"
            onClick={closeMobileMenu}
          >
            Smartwatch
          </Link>

          <Link
            href="/gadgets/q16-wireless-earbuds"
            className="text-gray-800 hover:text-green-600 transition"
            onClick={closeMobileMenu}
          >
            Earbuds
          </Link>

          {/* MOBILE SOLAR SUBMENU */}
          <div>
            <button
              type="button"
              onClick={() => setSolarOpen(!solarOpen)}
              aria-expanded={solarOpen}
              className="w-full flex items-center justify-between text-left text-gray-800 hover:text-green-600 transition"
            >
              Solar
              <span className="text-xs">
                {solarOpen ? "▲" : "▼"}
              </span>
            </button>

            {solarOpen && (
              <div className="mt-3 ml-3 pl-3 border-l-2 border-green-100 flex flex-col gap-3">
                <Link
                  href="/gadgets/solar-solutions"
                  className="text-sm text-gray-700 hover:text-green-600 transition"
                  onClick={closeMobileMenu}
                >
                  Solar Solutions
                  <span className="block text-xs text-gray-500 mt-1">
                    Solar cameras and rechargeable fans
                  </span>
                </Link>

                <Link
                  href="/gadgets/solar-products"
                  className="text-sm text-gray-700 hover:text-green-600 transition"
                  onClick={closeMobileMenu}
                >
                  Solar Power Stations
                  <span className="block text-xs text-gray-500 mt-1">
                    Colar solar power stations
                  </span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
