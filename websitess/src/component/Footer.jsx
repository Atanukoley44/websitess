import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import logo from "../assets/logo.png"; 

const Footer = () => {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Heavy Removal Services", href: "#services" },
    { name: "About Us", href: "#about" },
    { name: "Contact Us", href: "#contact" },
  ];

  const socialLinks = [
    { icon: <Facebook size={18} />, href: "#" },
    { icon: <Instagram size={18} />, href: "#" },
    { icon: <Linkedin size={18} />, href: "#" },
    { icon: <Twitter size={18} />, href: "#" },
  ];

  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* 1. Logo */}
        <div className="mb-10">
          <img src={logo} alt="Forte Logo" className="h-24 w-auto" />
        </div>

        {/* 2. Navigation Links */}
        <ul className="flex flex-wrap justify-center gap-6 md:gap-12 mb-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-800 hover:text-red-600 transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* 3. Social Media Icons */}
        <div className="flex gap-4">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="w-10 h-10 rounded-full border border-red-600 flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>

          

      </div>
    </footer>
  );
};

export default Footer;