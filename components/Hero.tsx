
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-start px-6 md:px-12 pt-32 md:pt-48 pb-20 relative overflow-hidden">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-12">
        <h1 className="text-7xl md:text-[140px] font-black uppercase leading-[0.9] tracking-tighter z-10 shrink-0">
          SEREN <br />
          <span className="text-outline">COMPANY</span>
        </h1>
        
        {/* Featured Image Area with Aspect Ratio focus to prevent cutting */}
        <div className="mt-8 md:mt-0 w-full md:w-[40%] relative group overflow-hidden border border-black/10 shadow-2xl aspect-[4/5] bg-white/10">
          <img 
            src="https://raw.githubusercontent.com/krtea5599/SEREN-Portfolio/91d191264acf69070659dafe564266d495643ead/%EC%9D%B4%EC%A0%95%ED%95%9C%20%ED%94%84%EB%A1%9C%ED%95%84.jpg" 
            alt="Seren Group Founder Profile" 
            className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-700"></div>
          <div className="absolute bottom-6 left-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-white bg-black px-3 py-1.5 shadow-lg">주식회사 세렌 대표</span>
          </div>
        </div>
      </div>
      
      <div className="mt-auto grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl">
        <div>
          <h2 className="text-xl md:text-2xl font-bold uppercase mb-4">HI! WE ARE SEREN GROUP</h2>
          <p className="text-sm md:text-lg leading-relaxed opacity-80 uppercase font-medium max-w-md">
            "단 하나의 콘텐츠에서 시작되는 무한한 브랜드 확장" <br />
            1인 법인이 실현하는 AI, IP, 그리고 지식 재산의 생태계를 구축합니다.
          </p>
        </div>
        <div className="flex flex-col justify-end">
          <p className="text-xs md:text-base leading-relaxed opacity-60 uppercase font-medium max-w-md">
            단순히 상품을 파는 회사가 아닙니다. AI, 출판, 교육, IP, 실물 상품, 컨설팅을 유기적으로 연결하는 브랜드 확장 실험 모델을 증명합니다.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
