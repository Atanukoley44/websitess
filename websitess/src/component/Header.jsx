import React, { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "../assets/logo.png"; 

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Navigation Data
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Heavy Removal Services", href: "#services" },
    { name: "About Us", href: "#about" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-white/95 backdrop-blur-sm text-black border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4 px-6 md:px-10">
        
        {/* Logo */}
        <div className="flex-shrink-0">
          <a href="#home">
            <img src={logo} alt="Forte Logo" className="h-10 md:h-12 w-auto object-contain" />
          </a>
        </div>

        {/* Desktop Navigation Links (Center) */}
        <div className="hidden lg:flex flex-grow justify-center">
          <ul className="flex space-x-10 text-[13px] font-bold tracking-widest uppercase">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="cursor-pointer hover:text-[#D32F2F] transition-colors duration-300"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info & Button (Right) */}
        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex items-center space-x-3">
            <div className="bg-[#D32F2F] p-2 rounded-full text-white shadow-md">
              <Phone size={14} fill="currentColor" />
            </div>
            <span className="text-xl font-[900] tracking-tighter">0439 503 000</span>
          </div>
          <a 
            href="#contact" 
            className="bg-[#D32F2F] text-white px-7 py-3 text-[12px] font-black uppercase tracking-widest hover:bg-black transition-all duration-300 shadow-lg shadow-red-900/10"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="lg:hidden p-2 text-[#D32F2F]" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`absolute top-full left-0 w-full bg-white border-t border-gray-100 lg:hidden transition-all duration-300 ease-in-out shadow-xl ${
          menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="p-8 flex flex-col items-center space-y-8 font-black uppercase tracking-widest text-sm">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMenuOpen(false)}
              className="hover:text-[#D32F2F]"
            >
              {link.name}
            </a>
          ))}
          
          <div className="w-full border-t border-gray-100 pt-8 flex flex-col items-center">
            <div className="flex items-center space-x-3 text-[#D32F2F] mb-6">
               <Phone size={20} fill="currentColor" />
               <span className="text-2xl font-black">0439 503 000</span>
            </div>
            <a 
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-[#D32F2F] text-white w-full py-4 text-center uppercase shadow-lg"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;