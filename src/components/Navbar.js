import React, { useState } from "react";
import { Link } from "react-router-dom"; // React Router

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50 scroll-smooth">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        
     {/* Brand Logo */}
<div className="flex items-center">
  <Link to="/" className="flex items-center">
<span className="ml-2 text-2xl font-bold tracking-wide text-white">
      YN Demolition
    </span>

    <img
      src="https://i.ibb.co/Dg5vnzDy/Whats-App-Image-2025-09-12-at-4-46-14-PM-removebg-preview.png"
      alt="YN Demolition Logo"
      className="h-12 w-auto"
    />
    
  </Link>
</div>


        {/* Mobile Menu Button */}
        <button
          className="lg:hidden block text-white focus:outline-none text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Desktop Menu Items */}
        <ul className="hidden lg:flex lg:space-x-6 font-medium">
          <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
          <li><Link to="/about" className="hover:text-yellow-400">About Us</Link></li>

          {/* Services Dropdown */}
          <li className="relative group">
            {/* Clickable button to overview page */}
            <Link
              to="/service"
              className="hover:text-yellow-400"
            >
              Services ▾
            </Link>

            <ul className="absolute left-0 hidden group-hover:block bg-gray-800 text-sm rounded shadow-lg w-56 z-50">
              <li><Link to="/residential" className="block px-4 py-2 hover:bg-gray-700">Residential Demolition</Link></li>
              <li><Link to="commercial" className="block px-4 py-2 hover:bg-gray-700">Commercial Demolition</Link></li>
              <li><Link to="/highrise" className="block px-4 py-2 hover:bg-gray-700">High-Rise Demolition</Link></li>
              <li><Link to="industrial" className="block px-4 py-2 hover:bg-gray-700">Industrial & Infrastructure</Link></li>
              <li><Link to="/asbestos" className="block px-4 py-2 hover:bg-gray-700">Asbestos Removal</Link></li>
              <li><Link to="recycling" className="block px-4 py-2 hover:bg-gray-700">Recycling & Remediation</Link></li>
            </ul>
          </li>

          <li><Link to="/sectors" className="hover:text-yellow-400">Sectors</Link></li>
          <li><Link to="/projects" className="hover:text-yellow-400">Projects</Link></li>
          <li><Link to="/blog" className="hover:text-yellow-400">Blog</Link></li>
          <li><Link to="/contact" className="hover:text-yellow-400">Contact Us</Link></li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-gray-800 px-4 py-4 space-y-2">
          <Link to="/" className="block hover:text-yellow-400">Home</Link>
          <Link to="/about" className="block hover:text-yellow-400">About Us</Link>

          {/* Mobile Dropdown */}
          <details className="group">
            <summary className="cursor-pointer hover:text-yellow-400">
              <Link to="/services">Services ▾</Link>
            </summary>
            <div className="pl-4 mt-2 space-y-1">
              <Link to="/residential" className="block hover:text-yellow-400">Residential Demolition</Link>
              <Link to="commercial" className="block hover:text-yellow-400">Commercial Demolition</Link>
              <Link to="/highrise" className="block hover:text-yellow-400">High-Rise Demolition</Link>
              <Link to="industrial" className="block hover:text-yellow-400">Industrial & Infrastructure</Link>
              <Link to="/asbestos" className="block hover:text-yellow-400">Asbestos Removal</Link>
              <Link to="recycling" className="block hover:text-yellow-400">Recycling & Remediation</Link>
            </div>
          </details>

          <Link to="/sectors" className="block hover:text-yellow-400">Sectors</Link>
          <Link to="/projects" className="block hover:text-yellow-400">Projects</Link>
          <Link to="/blog" className="block hover:text-yellow-400">Blog</Link>
          <Link to="/contact" className="block hover:text-yellow-400">Contact Us</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
