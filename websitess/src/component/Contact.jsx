import React from 'react';
import { User, Phone, Mail, ChevronDown, HelpCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="bg-[#111111] text-white py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <span className="bg-gradient-to-r from-red-600 to-transparent text-white text-[10px] font-black uppercase tracking-[0.4em] px-6 py-2">
              Contact Us
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
            Contact Forte Heavy <span className="text-red-600">Removals</span>
          </h2>
        </div>

        {/* Form Container */}
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* First Name */}
            <div className="relative">
              <input type="text" placeholder="First Name*" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm" />
              <User size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white" />
            </div>

            {/* Last Name */}
            <div className="relative">
              <input type="text" placeholder="Last Name*" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm" />
              <User size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white" />
            </div>

            {/* Phone */}
            <div className="relative">
              <input type="tel" placeholder="Phone *" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm" />
              <Phone size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white" />
            </div>

            {/* Email */}
            <div className="relative">
              <input type="email" placeholder="Email *" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm" />
              <Mail size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white" />
            </div>

            {/* Piano Select */}
            <div className="relative">
              <select className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm appearance-none text-white">
                <option>Piano</option>
                <option>Upright Piano</option>
                <option>Grand Piano</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
            </div>

            {/* Pool Table Select */}
            <div className="relative">
              <select className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm appearance-none text-white">
                <option>Pool Table/Billiard</option>
                <option>6ft Table</option>
                <option>8ft Table</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
            </div>

            {/* Dimensions */}
            <input type="text" placeholder="Safe/Strong Box Dimensions" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 text-sm" />

            {/* Other Items */}
            <input type="text" placeholder="Other Items" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 text-sm" />

            {/* Pickup Location */}
            <input type="text" placeholder="Pick up Location" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 text-sm" />

            {/* Delivery Location */}
            <input type="text" placeholder="Delivery Location*" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 text-sm" />

            {/* Difficult Access Select */}
            <div className="relative">
              <select className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm appearance-none text-gray-400">
                <option>Difficult Access *</option>
                <option>Stairs</option>
                <option>Narrow Passage</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>

            {/* Steps Select */}
            <div className="relative">
              <select className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm appearance-none text-gray-400">
                <option>Number of Steps</option>
                <option>1-5 steps</option>
                <option>5-10 steps</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>

          </div>

          {/* More Information Textarea */}
          <textarea 
            placeholder="More Information" 
            rows="5" 
            className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm resize-none"
          ></textarea>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <select className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 transition-colors text-sm appearance-none text-gray-400">
                <option>Where did you find us? *</option>
                <option>Google</option>
                <option>Social Media</option>
                <option>Word of Mouth</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>

            <div className="relative">
              <input type="text" placeholder="Security Question - What is thirteen minus 6? *" className="w-full bg-[#1a1a1a] border border-white/10 px-4 py-3 outline-none focus:border-red-600 text-sm" />
              <HelpCircle size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </div>

          {/* Submit Button */}
          <button className="w-full bg-[#D32F2F] hover:bg-black text-white py-4 font-black uppercase tracking-widest transition-all duration-300 shadow-xl">
            Submit
          </button>
        </form>

        {/* Footer Copyright */}
        <p className="text-center text-gray-600 text-[10px] mt-12 uppercase tracking-widest">
          Copyright © 2026 Forte Heavy Removals & Logistics. All Rights Reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;