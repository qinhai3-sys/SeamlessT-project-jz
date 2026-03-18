import React from 'react';
import { Globe, Share2, MapPin, ArrowUpRight } from 'lucide-react';

const chooseUsData = [
  {
    icon: Globe,
    title: "Cross-Border Connector\n(Global to MENA)",
    items: [
      "Providing a seamless gateway for global e-commerce, gaming, and digital service giants to penetrate the Bahraini and wider GCC markets.",
      "Offering localized payment distribution and multi-currency collection."
    ]
  },
  {
    icon: MapPin,
    title: "Local Empowerment\n(B2B & Global Focus)",
    items: [
      "Equipping Bahraini merchants with \"Plug-and-Play\" digital acquiring capabilities.",
      <span key="1">Supporting local payment schemes like <strong className="font-semibold text-[#0C182D]">BenefitPay</strong> alongside global card networks (Visa/Mastercard).</span>,
      "Bring in Asia e-wallets"
    ]
  },
  {
    icon: Share2,
    title: "Ecosystem Synergy\n(Payment-as-a-Service)",
    items: [
      <span key="2"><strong className="font-semibold text-[#0C182D]">Product suits:</strong> Meeting merchant requirement through partnerships with local retail banks</span>,
      <span key="3"><strong className="font-semibold text-[#0C182D]">Security Standard:</strong> Operations safeguarded by the latest <strong className="font-semibold text-[#0C182D]">PCI DSS v4.0</strong></span>
    ]
  }
];

export function WhyChooseUsSection() {
  return (
    <div className="w-full bg-[#F5F7FA] py-24 md:py-32 flex flex-col items-center justify-center relative overflow-hidden" data-name="WhyChooseUsSection">
      {/* Title */}
      <div className="w-full max-w-[1200px] px-6 mb-12 md:mb-16 text-center">
        <h2 className="font-['Roboto',sans-serif] font-bold leading-tight text-[#0C182D] text-[32px] md:text-[40px]">
          Why businesses choose SeamlessT
        </h2>
      </div>

      {/* Content Container with Grid Layout */}
      <div className="w-full max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          
          {chooseUsData.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="flex flex-col bg-white rounded-[12px] border border-[#0C182D]/10 p-8 lg:p-10 h-full relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-[#0C182D]/20 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-6 lg:mb-8 text-[#94BF3D]">
                  <Icon strokeWidth={1.5} className="w-10 h-10 lg:w-11 lg:h-11" />
                </div>

                {/* Card Title */}
                <h3 className="text-[#0C182D] font-semibold text-[20px] lg:text-[22px] leading-snug whitespace-pre-line mb-4">
                  {service.title}
                </h3>

                {/* Content */}
                <div className="flex flex-col gap-3 mb-16">
                  {service.items.map((item, i) => (
                    <div key={i} className="flex items-start text-[#0C182D]/70 text-[15px] lg:text-[16px] leading-[1.6]">
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Bottom Left Arrow Circle */}
                <div className="absolute bottom-8 left-8 lg:left-10 w-[38px] h-[38px] rounded-full border border-[#0C182D]/20 flex items-center justify-center text-[#94BF3D] group-hover:bg-[#94BF3D] group-hover:text-white group-hover:border-[#94BF3D] transition-colors cursor-pointer">
                  <ArrowUpRight strokeWidth={1.5} className="w-5 h-5" />
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
