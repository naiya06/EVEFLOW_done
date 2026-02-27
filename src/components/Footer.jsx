import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow">
        {/* Main content */}
      </div>

      <footer className="fixed bottom-0 w-full bg-gradient-to-r from-[#965e78] via-[#96647e] to-[#967489] text-white py-3 border-t border-white/20 shadow-xl backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center space-x-16 md:space-x-24">
            {/* Navigation Items */}
            <NavItem to="/" image="./image/logo markisa.png" label="Today" />
            <NavItem to="/catatan" image="./image/logo kalender.png" label="Catatan" />
            <NavItem to="/saya" image="./image/cewe.png" label="Saya" />
          </div>
        </div>
      </footer>
    </div>
  );
};

// Separate component for navigation items
const NavItem = ({ to, image, label }) => (
  <Link
    to={to}
    className="group flex flex-col items-center transition-all duration-300"
  >
    <div className="relative p-2 rounded-2xl bg-white/10 backdrop-blur-sm 
                    shadow-lg group-hover:shadow-xl group-hover:shadow-white/20
                    border-2 border-white/20 group-hover:border-white/40
                    transform group-hover:scale-110 transition-all duration-300">
      <img
        src={image}
        alt={`Logo ${label}`}
        className="w-12 h-12 rounded-xl object-contain"
      />
      <div className="absolute inset-0 rounded-2xl bg-white/5 opacity-0 
                      group-hover:opacity-100 transition-opacity duration-300" />
    </div>
    <p className="mt-2 text-sm font-medium tracking-wide
                  group-hover:text-white transition-colors duration-300">
      {label}
    </p>
  </Link>
);

export default Footer;
