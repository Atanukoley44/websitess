import React from "react";
 

const About = () => {
  return (
    <section id="about" className="bg-[#111111] text-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT SIDE: OVERLAPPING IMAGES */}
        <div className="relative flex justify-center lg:justify-start">
          {/* Main Large Image */}
          <div className="relative w-full max-w-[450px] aspect-[4/5] z-10">
            <img 
              src='src/assets/about2.png' 
              alt="Piano removal lift" 
              className="w-full h-full object-cover shadow-2xl"
            />
          </div>

          {/* Smaller Overlapping Image (Forte Sign) */}
          <div className="absolute -bottom-10 -right-4 md:right-0 w-[60%] aspect-square z-20 border-[8px] border-[#111111] shadow-2xl">
            <img 
              src="src/assets/about3.png" 
              alt="Forte branding" 
              className="w-full h-full object-cover"
            />
          </div>

          
        </div>

        {/* RIGHT SIDE: CONTENT */}
        <div className="flex flex-col space-y-6 lg:pl-10">
          {/* Red Gradient Badge */}
          <div className="flex">
            <span className="bg-gradient-to-r from-red-600 to-transparent text-white text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5">
              About Us
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-black leading-[1.1] uppercase tracking-tighter">
            Your Local Heavy <br />
            Removal <span className="text-red-600">Specialists</span>
          </h2>

          {/* Paragraphs */}
          <div className="space-y-4 text-gray-300 text-sm md:text-base leading-relaxed max-w-lg">
            <p>
              Forte Heavy Removals was established in 2014, out of a both
              passion and desire to offer superior heavy removalist services
              in Perth.
            </p>
            <p>
              We aimed to offer an improved level of service and skill
              which was lacking in the industry. The relocation of heavy and
              awkward objects requires specific skills and equipment to
              ensure the job is completed properly.
            </p>
            <p>
              As a family business, our heavy removal experience goes back a 
              generation helping us to offer superior services.
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button className="bg-red-600 hover:bg-white hover:text-red-600 text-white px-8 py-4 text-xs font-black uppercase tracking-widest transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;