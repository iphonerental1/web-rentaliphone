/**
 * LAYOUTS — kerangka halaman publik customer (CustomerLayout).
 */

import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, MapPin } from "lucide-react";
import { Divider } from "../ui";
import { STORE_LOCATION } from "../common/LocationSection";

// ═══════════════════════════════════════════════════════
// CUSTOMER NAVBAR
// ═══════════════════════════════════════════════════════
export const CustomerNavbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: "/katalog", label: "Katalog iPhone" },
    { to: "/cara-sewa", label: "Cara Sewa" },
    { to: "/faq", label: "FAQ" },
    { to: "/lokasi", label: "Lokasi" },
  ];

  return (
    <nav className="bg-white/85 backdrop-blur-xl sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-container mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 bg-[#0071E3] rounded-lg flex items-center justify-center text-white font-bold text-lg">
              i
            </div>
            <span className="font-bold text-xl text-[#1D1D1F] tracking-tight">
              iRent
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#0071E3] bg-[#E8F2FD]"
                      : "text-gray-600 hover:text-[#0071E3]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="md:hidden flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Buka menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-[#F5F5F7]"
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

// ═══════════════════════════════════════════════════════
// CUSTOMER FOOTER
// ═══════════════════════════════════════════════════════
export const CustomerFooter = () => (
  <footer className="bg-white border-t border-gray-100 mt-16">
    <div className="max-w-container mx-auto px-5 sm:px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 bg-[#0071E3] rounded-lg flex items-center justify-center text-white font-bold text-lg">
              i
            </div>
            <span className="font-bold text-lg text-[#1D1D1F]">iRent</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            Platform sewa iPhone terpercaya. Unit original, baterai prima,
            proses cepat dan transparan.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold text-[#1D1D1F] mb-3 uppercase tracking-wide">
            Layanan
          </p>
          <ul className="space-y-2">
            <li>
              <Link
                to="/katalog"
                className="text-xs text-gray-500 hover:text-[#0071E3]"
              >
                Katalog iPhone
              </Link>
            </li>
            <li>
              <Link
                to="/cara-sewa"
                className="text-xs text-gray-500 hover:text-[#0071E3]"
              >
                Cara Sewa
              </Link>
            </li>
            <li>
              <Link
                to="/faq"
                className="text-xs text-gray-500 hover:text-[#0071E3]"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                to="/lokasi"
                className="text-xs text-gray-500 hover:text-[#0071E3]"
              >
                Lokasi Toko
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold text-[#1D1D1F] mb-3 uppercase tracking-wide">
            Kontak & Lokasi
          </p>
          <ul className="space-y-2 text-xs text-gray-500">
            <li>WhatsApp: 0812-2518-8023</li>
            <li>Email: iphonerental00@gmail.com</li>
            <li className="flex items-start gap-1.5">
              <MapPin size={12} className="mt-0.5 shrink-0" />
              <a
                href={STORE_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0071E3] underline"
              >
                {STORE_LOCATION.name}, {STORE_LOCATION.city}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Divider className="my-8" />

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[11px] text-gray-400">
          © {new Date().getFullYear()} iRent Platform. Seluruh hak cipta
          dilindungi.
        </p>
      </div>
    </div>
  </footer>
);

// ═══════════════════════════════════════════════════════
// CUSTOMER LAYOUT
// ═══════════════════════════════════════════════════════
export const CustomerLayout = () => (
  <div className="min-h-screen bg-[#F5F5F7] flex flex-col">
    <CustomerNavbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <CustomerFooter />
  </div>
);
