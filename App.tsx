
import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import ProjectItem from './components/ProjectItem.tsx';
import Testimonial from './components/Testimonial.tsx';
import Systems from './components/Systems.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import { PILLARS, VISION_IMAGE } from './constants.tsx';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen selection:bg-black selection:text-[#E0D7FF]">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Intro Vision Section */}
        <section id="vision" className="px-6 md:px-12 py-32 border-t border-black bg-[#E0D7FF]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            
            {/* Left: Graphic Typography */}
            <div className="md:col-span-4 flex justify-start order-1">
              <div className="relative inline-block">
                <h2 className="relative z-10 flex flex-col leading-none tracking-tighter uppercase font-black">
                  <span className="text-6xl md:text-[90px] text-black mb-1">
                    SEREN
                  </span>
                  <span className="text-6xl md:text-[90px] text-outline ml-4 md:ml-6 -mt-1">
                    VISION
                  </span>
                </h2>
              </div>
            </div>

            {/* Middle: Featured Image */}
            <div className="md:col-span-4 order-3 md:order-2">
              <div className="relative aspect-[3/4] overflow-hidden border border-black group">
                <img 
                  src={VISION_IMAGE} 
                  alt="Vision Visual" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
                <div className="absolute bottom-4 right-4 w-12 h-12 border border-white/30"></div>
              </div>
            </div>

            {/* Right: Text Description */}
            <div className="md:col-span-4 flex flex-col order-2 md:order-3">
              <p className="text-xl md:text-2xl font-medium leading-relaxed text-black/90">
                세렌(SEREN)은 기술과 철학이 만나는 곳입니다. 1인 법인 기반의 다각화 비즈니스 구조를 통해 
                <span className="italic font-serif-display text-black"> 콘텐츠 하나가 브랜드가 되고, 기술을 만나 시스템으로 완성되는 과정 </span> 
                자체를 증명합니다.
              </p>
              <div className="mt-10 flex flex-col gap-6">
                <div className="flex gap-4">
                  <div className="h-[1px] w-12 bg-black self-center"></div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Our Core Philosophy</span>
                </div>
                <p className="text-[11px] font-bold uppercase opacity-50 leading-loose max-w-xs">
                  단순한 비즈니스를 넘어, 창의적인 영감이 권리가 되고 수익이 되는 지속 가능한 창작 생태계를 설계합니다.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Pillars Section */}
        <section id="work" className="flex flex-col">
          <div className="px-6 md:px-12 py-16 border-y border-black flex justify-between items-center bg-[#E0D7FF]">
             <h2 className="relative z-10 flex flex-col leading-none tracking-tighter uppercase font-black">
                  <span className="text-6xl md:text-[90px] text-black mb-1">
                    SEREN
                  </span>
                  <span className="text-6xl md:text-[90px] text-outline ml-4 md:ml-6 -mt-1">
                    Project
                  </span>
                </h2>
            <div className="hidden md:block text-[10px] font-bold uppercase opacity-60 tracking-[0.3em]">
              The 5 Core Pillars
            </div>
          </div>
          
          {PILLARS.map((project, index) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))}
        </section>

        <Testimonial />
        <Systems />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
