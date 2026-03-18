import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Globe, ShieldCheck, Cpu, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import imgRectangle3 from "../../assets/33282c0e4e95790d00a689a440744cee8a520f03.png";

const servicesData = [
  {
    title: "Bahrain Rooted",
    icon: MapPin,
    image: imgRectangle3,
    features: [
      { title: "Regulatory Adherence", desc: "Fully aligned with CBB Rulebook Volume 5 (HC, FC, and BC Modules)." },
      { title: "Physical Presence", desc: "Established operational headquarters in Manama, Bahrain." },
      { title: "MLRO Independence", desc: "Directly reporting to the Board of Directors, ensuring local operational sovereignty." }
    ]
  },
  {
    title: "Asian Technology",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1754738381783-f9a2847bfef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdGVjaG5vbG9neSUyMGFic3RyYWN0JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NzM2OTExNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    features: [
      { title: "Proven Architecture", desc: "Powered by high-concurrency, distributed payment systems developed in Asia's leading tech hubs." },
      { title: "Performance", desc: "Capable of processing millions of transactions per second with 99.99% uptime and sub-second latency." },
      { title: "Future-Proof", desc: "Cloud-native deployment with strict logical data isolation for Bahraini merchant data." }
    ]
  },
  {
    title: "Global Experience",
    icon: Globe,
    image: "https://images.unsplash.com/photo-1712508818413-76a31994b525?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZ2xvYmFsJTIwbmV0d29yayUyMHNwYWNlfGVufDF8fHx8MTc3Mzc1NjA3Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    features: [
      { title: "Management DNA", desc: "20+ years of leadership at major US-funded banks and global payment giants (e.g., Seamless Transact ecosystem)." },
      { title: "Risk Expertise", desc: "Deep-seated knowledge in cross-border clearing, multi-currency settlement, and high-risk industry mitigation." }
    ]
  }
];

export function ServicesSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const maxStartIndex = Math.max(0, servicesData.length - 3);

  const handleNext = () => {
    if (startIndex < maxStartIndex) {
      setStartIndex(prev => prev + 1);
      setActiveIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(prev => prev - 1);
      setActiveIndex(prev => prev - 1);
    }
  };

  return (
    <div className="w-full bg-white py-24 flex flex-col items-center relative overflow-hidden" data-name="ServicesSection">
      
      {/* Title Container */}
      <div className="flex flex-col items-center justify-center relative shrink-0 text-center w-full max-w-[1200px] gap-6 px-4 mb-20">
        <h2 className="font-['Roboto:Black',sans-serif] font-black leading-none text-[#0C182D] text-[48px] tracking-[-0.9px]">
          Licensed Excellence in Payment Services
        </h2>
        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] text-[#6E6E6E] text-[20px] max-w-[1000px]">
          Seamless Transact secured Bahrain Central Bank licensed Payment Service Provider IPA on Oct 28 2025,<br /> uniquely positioned at the intersection of regulatory compliance, technological innovation, and global market expertise.
        </p>
      </div>

      {/* Accordion Carousel Container */}
      <div className="w-full max-w-[1443px] mx-auto overflow-hidden px-4 sm:px-0">
        <motion.div 
          className="flex gap-[32px] h-[600px]"
          animate={{ x: -startIndex * (400 + 32) }}
          transition={{ type: 'spring', bounce: 0, duration: 0.6 }}
        >
          {servicesData.map((item, index) => {
            const isActive = index === activeIndex;
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                animate={{ width: isActive ? 579 : 400 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.6 }}
                onMouseEnter={() => setActiveIndex(index)}
                className={`relative h-[600px] shrink-0 rounded-[16px] overflow-hidden cursor-pointer ${
                  isActive ? 'bg-[#0C182D]' : 'bg-[#F1F2F6]'
                }`}
              >
                {/* Active State Background & Overlays */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 pointer-events-none"
                    >
                      <ImageWithFallback 
                        src={item.image} 
                        alt={item.title} 
                        className="absolute inset-0 w-full h-full object-cover" 
                      />
                      {/* Gradient Frosted Glass Effect (Top to Bottom) */}
                      <div 
                        className="absolute inset-0 backdrop-blur-[4px] bg-white/5"
                        style={{ 
                          maskImage: 'linear-gradient(to bottom, black 0%, black 40%, transparent 100%)', 
                          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 40%, transparent 100%)' 
                        }} 
                      />
                      
                      {/* Noise Texture for Frosted Glass Realism */}
                      <div 
                        className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
                        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E")' }}
                      />

                      {/* Dark Gradient Overlay (Bottom to Top) */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C182D] via-[#0C182D]/90 to-transparent" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Content */}
                <div className={`absolute top-[64px] transition-all duration-500 flex flex-col h-[calc(100%-128px)] z-10 ${
                  isActive ? 'left-[64px] w-[calc(100%-128px)]' : 'left-[32px] w-[336px]'
                }`}>
                  
                  {/* Icon Circle */}
                  <div className={`size-[80px] rounded-[100px] flex items-center justify-center shrink-0 transition-colors duration-500 ${
                    isActive ? 'bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-white/20 text-white shadow-lg' : 'bg-white text-[#0C182D]'
                  }`}>
                    <Icon size={32} strokeWidth={2} />
                  </div>

                  {/* Texts Block */}
                  <div className="flex flex-col gap-[32px] w-full mt-[48px] relative z-10">
                    <h3 className={`font-['Roboto:Black',sans-serif] text-[36px] font-black leading-[1.1] tracking-[-0.5px] transition-colors duration-500 ${
                      isActive ? 'text-white' : 'text-[#0C182D]'
                    }`}>
                      {item.title}
                    </h3>

                    {/* Features List */}
                    <div className={`flex flex-col gap-[20px] transition-all duration-500 ${
                      isActive 
                        ? 'w-full max-w-[400px]' 
                        : 'w-full'
                    }`}>
                      {item.features.map((feature, idx) => (
                        <div key={idx} className="flex flex-col gap-[6px]">
                          <span className="font-['Roboto:Bold',sans-serif] text-[#94BF3D] text-[16px] font-bold leading-[1.2] tracking-[0.5px] uppercase">
                            {feature.title}
                          </span>
                          <span className={`font-['Roboto:Regular',sans-serif] text-[14px] font-normal leading-[1.5] transition-colors duration-500 ${
                            isActive ? 'text-white' : 'text-[#0C182D]'
                          }`}>
                            {feature.desc}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

    </div>
  );
}
