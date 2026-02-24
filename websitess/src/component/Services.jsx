import React from 'react'
import { 
  Music, ShieldCheck, Building2, MoveRight, CircleDot, 
  Phone, FileText, ClipboardList, Star, Quote, 
  ChevronLeft, ChevronRight 
} from 'lucide-react'
// Ensure this path matches your folder structure
import movingImg from "../assets/about4.png"; 

const Services = () => {
  // Data for Services Grid
  const servicesData = [
    {
      icon: <Music className="w-6 h-6" />,
      title: "Piano Removal",
      description: "Forte Heavy Removals are a reputable and skilled Perth piano removalist."
    },
    {
      icon: <CircleDot className="w-6 h-6" />, 
      title: "Pool Table Removal",
      description: "Forte Heavy Removals are an experienced Perth pool table & billiard table removalists."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Safe Removal",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris ullamco laboris."
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "Commercial Removal",
      description: "Nemo enim ipsam voluptat quia voluptas sit aspernatur aut odit aut fugit, sed quia."
    }
  ];

  // Data for Removal Process
  const processSteps = [
    { title: "Get In Touch", desc: "Duis aute irure dolor in reprehenderit voluptate", icon: <Phone size={24} /> },
    { title: "Receive Your Quote", desc: "Sed ut perspiciatis unde omnis iste natus error", icon: <FileText size={24} /> },
    { title: "Plan & Prepare", desc: "Nemo enim ipsam volupta quia voluptas sit aspernatur", icon: <ClipboardList size={24} /> },
    { title: "Secure Removal", desc: "Neque porro quisquam est, qui dolorem", icon: <ShieldCheck size={24} /> },
  ];

  // Data for Testimonials
  const reviews = [
    { name: "Clinton Gray", text: "Andy has done two jobs for me now and on both occasions not only have he done the jobs efficiently...", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Ben Bijsterbosch", text: "Thanks so much to Andy and his team for transporting our family's piano from Anketell to our home...", img: "https://randomuser.me/api/portraits/men/44.jpg" },
    { name: "Joana Partyka", text: "Had such a great experience with Andy and his team when I needed my 200kg kiln moved - professional...", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Devid Desuza", text: "Thanks very much professional, fast on moving our piano. I would recommend Forte to anyone...", img: "https://randomuser.me/api/portraits/men/66.jpg" },
  ];

  return (
    <div className="antialiased">
      
      {/* 1. SPECIALISED SERVICES GRID */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center mb-8">
            <span className="bg-gradient-to-r from-[#D32F2F] to-transparent text-white text-[10px] font-black uppercase tracking-[0.4em] px-6 py-2">
              Services
            </span>
          </div>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-[900] text-[#1a1a1a] tracking-tighter uppercase mb-6">
              Specialised Moving <span className="text-[#D32F2F]">Services</span>
            </h2>
            <p className="text-gray-600 text-sm md:text-lg max-w-3xl mx-auto font-medium">
              At Forte, we have the experience and specialised equipment to move heavy and awkward items.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map((service, index) => (
              <div key={index} className="bg-[#DCDCDC] p-10 flex flex-col items-start transition-all duration-300 hover:shadow-2xl group cursor-pointer border-b-4 border-transparent hover:border-[#D32F2F]">
                <div className="bg-[#D32F2F] text-white p-5 rounded-full mb-8 shadow-lg group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-black text-[#1a1a1a] mb-4 uppercase tracking-tight">{service.title}</h3>
                <p className="text-gray-600 text-[14px] leading-relaxed mb-8 font-medium">{service.description}</p>
                <button className="mt-auto flex items-center gap-3 text-[11px] font-black uppercase tracking-widest hover:text-[#D32F2F] group/btn">
                  Learn More <MoveRight size={18} className="text-[#D32F2F] group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SPECIALISTS SPLIT-SCREEN (RED BOX) */}
      <section className="flex flex-col lg:flex-row min-h-[650px] w-full overflow-hidden">
        <div className="w-full lg:w-1/2 h-[450px] lg:h-auto relative">
          <img src={movingImg} alt="Complex Move" className="w-full h-full object-cover" />
          <div className="absolute top-0 right-0 h-full w-1.5 bg-blue-500 hidden lg:block"></div>
        </div>
        <div className="w-full lg:w-1/2 bg-[#D32F2F] text-white p-10 md:p-20 flex flex-col justify-center items-start">
          <div className="mb-10">
            <div className="bg-gradient-to-r from-white/95 to-transparent px-6 py-2 inline-block border-l-4 border-white">
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-[#D32F2F]">Who We Are</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10 leading-none">
            Specialists in Heavy <br /> and <span className="text-white/80">Complex Moves</span>
          </h2>
          <p className="text-sm md:text-base font-medium leading-relaxed max-w-xl mb-12 text-white/90">
            Whether you are moving houses or moving office, we can move your heavy items without a hitch. At Forte, we pride ourselves on the ability to relocate equipment safely.
          </p>
          <button className="bg-white text-[#D32F2F] hover:bg-black hover:text-white px-14 py-5 text-xs font-black uppercase tracking-[0.2em] transition-all">
            Learn More
          </button>
        </div>
      </section>

      {/* 3. OUR REMOVAL PROCESS */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center mb-6">
             <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.3em] border-y border-red-200 py-1 px-8">Services</span>
          </div>
          <h2 className="text-center text-4xl md:text-5xl font-black uppercase tracking-tighter mb-20">
            Our Removal <span className="text-[#D32F2F]">Process</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {processSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group relative z-10">
                <div className="w-20 h-20 bg-[#D32F2F] text-white rounded-full flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full border-t-2 border-dashed border-red-300 -z-10"></div>
                )}
                <h3 className="text-lg font-black uppercase mb-4">{step.title}</h3>
                <p className="text-gray-500 text-[13px] leading-relaxed max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLIENT TESTIMONIALS */}
      <section className="py-24 bg-[#F2F2F2]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center mb-6">
             <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.3em] border-y border-red-200 py-1 px-8">Testimonial</span>
          </div>
          <h2 className="text-center text-4xl md:text-5xl font-black uppercase tracking-tighter mb-16">
            Reviews From Our <span className="text-[#D32F2F]">Clients</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-[#DCDCDC] p-10 relative flex flex-col hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-xl">
                <Quote className="absolute top-6 right-6 text-red-600/10" size={50} fill="currentColor" />
                <img src={rev.img} alt={rev.name} className="w-16 h-16 rounded-full border-4 border-white mb-6 shadow-md" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-orange-500 text-orange-500" />)}
                </div>
                <p className="text-gray-700 text-[13px] leading-relaxed mb-8 font-medium">"{rev.text}"</p>
                <div className="mt-auto">
                  <h4 className="font-black uppercase text-sm">{rev.name}</h4>
                  <p className="text-red-600 text-[10px] font-bold uppercase tracking-widest">Verified Client</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-3 mt-12">
            <button className="p-3 border border-gray-300 hover:bg-[#D32F2F] hover:text-white transition-all"><ChevronLeft size={20} /></button>
            <button className="p-3 bg-[#D32F2F] text-white hover:bg-black transition-all"><ChevronRight size={20} /></button>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Services;