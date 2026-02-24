import React from 'react'

const Home = () => {
  return (
    <div>
       <section className="pt-24 min-h-screen flex flex-col lg:flex-row">
      {/* Left Content Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-white">
        <div className="max-w-xl">
          {/* Small Badge */}
          <div className="bg-gradient-to-r from-red-600 to-transparent text-white text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5">
            Specialised Movers Perth
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-6xl font-black text-[#1a1a1a] leading-[1.1] mb-6 tracking-tight">
            PERTH’S LEADING SPECIALISED <br />
            <span className="text-[#D32F2F]">HEAVY MOVERS</span>
          </h1>

          {/* Description */}
          <p className="text-gray-700 text-lg leading-relaxed mb-10 font-medium">
            Forte Heavy Removals is Perth's preferred specialised mover. 
            Our company is locally owned and operated, offering superior 
            heavy item removal services to Perth and surrounding suburbs.
          </p>

          {/* CTA Button */}
          <button className="bg-[#D32F2F] text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-black transition-all">
            Contact Us
          </button>
        </div>
      </div>

      {/* Right Image Area */}
      <div className="w-full lg:w-1/2 h-[500px] lg:h-auto overflow-hidden">
        <img 
          src="src/assets/about1.png" 
          alt="Heavy Moving Elephant" 
          className="w-full h-full object-cover"
        />
      </div>
    </section>
    </div>
  )
}

export default Home
