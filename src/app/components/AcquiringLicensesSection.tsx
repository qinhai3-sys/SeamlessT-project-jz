import React from 'react';

const col1Logos = [
  { id: 'visa', name: 'VISA', type: 'visa' },
  { id: 'mastercard', name: 'Mastercard', type: 'mastercard' },
  { id: 'amex', name: 'AMEX', type: 'amex' }
];

const col2Logos = [
  { id: 'benefit', name: 'Benefit', type: 'benefit' },
  { id: 'unionpay', name: 'UnionPay', type: 'unionpay' },
  { id: 'jcb', name: 'JCB', type: 'jcb' }
];

function LogoCard({ type }: { type: string }) {
  return (
    <div className="flex items-center justify-center shrink-0 w-[200px] h-[120px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#0C182D]/5 transition-transform duration-300 hover:scale-105">
      {type === 'visa' && (
        <span className="text-[44px] font-black italic text-[#1A1F71] tracking-tighter">VISA</span>
      )}
      {type === 'mastercard' && (
        <div className="flex items-center">
          <div className="w-[52px] h-[52px] bg-[#EB001B] rounded-full mix-blend-multiply opacity-90"></div>
          <div className="w-[52px] h-[52px] bg-[#F79E1B] rounded-full mix-blend-multiply opacity-90 -ml-6"></div>
        </div>
      )}
      {type === 'amex' && (
        <div className="bg-[#2671B9] text-white px-5 py-2 font-bold text-2xl tracking-widest rounded-sm shadow-inner">
          AMEX
        </div>
      )}
      {type === 'benefit' && (
        <span className="text-[#00A098] font-black text-3xl tracking-wide">Benefit</span>
      )}
      {type === 'unionpay' && (
        <div className="flex flex-col items-center">
          <div className="text-[#007C85] font-black text-[22px] leading-none">UnionPay</div>
          <div className="flex gap-1 mt-1">
            <div className="h-1 w-4 bg-[#E31837] rounded-full"></div>
            <div className="h-1 w-4 bg-[#007C85] rounded-full"></div>
            <div className="h-1 w-4 bg-[#00A098] rounded-full"></div>
          </div>
        </div>
      )}
      {type === 'jcb' && (
        <div className="font-black text-[42px] tracking-tighter flex">
          <span className="text-[#0F39AF]">J</span>
          <span className="text-[#E1251B]">C</span>
          <span className="text-[#00893F]">B</span>
        </div>
      )}
    </div>
  );
}

export function AcquiringLicensesSection() {
  return (
    <div className="w-full bg-[#F5F7FA] py-24 md:py-32 flex flex-col items-center justify-center relative overflow-hidden" data-name="AcquiringLicensesSection">
      
      {/* Inline styles for custom infinite scroll keyframes */}
      <style>{`
        @keyframes customScrollUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes customScrollDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        .animate-licenses-up {
          animation: customScrollUp 25s linear infinite;
        }
        .animate-licenses-down {
          animation: customScrollDown 25s linear infinite;
        }
      `}</style>

      <div className="w-full max-w-[1280px] px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center">
        
        {/* Left Column: Text Content */}
        <div className="flex flex-col text-left max-w-[500px]">
          <h2 className="font-['Roboto',sans-serif] font-bold text-[#0C182D] text-[36px] md:text-[48px] leading-[1.1] mb-6">
            Principal Acquiring Licenses
          </h2>
          <p className="text-[#0C182D]/70 text-[16px] md:text-[18px] leading-[1.6]">
            Eazy Financial Services is a Principal Acquirer Member with VISA®, MasterCard®, JCB®, UnionPay® & Benefit®. In addition Eazy is a Channel Acquirer partner with Amex®.
          </p>
        </div>

        {/* Right Column: Scrolling Logos */}
        <div 
          className="relative h-[500px] md:h-[600px] w-full flex justify-center md:justify-end gap-6 md:gap-[40px] overflow-hidden pointer-events-none"
          style={{ 
            maskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)', 
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)' 
          }}
        >
          
          {/* Scrolling Column 1 (Scrolls Up) */}
          <div className="flex flex-col animate-licenses-up w-[200px]">
             {/* Set 1 */}
             <div className="flex flex-col items-center gap-[40px] md:gap-[60px] pb-[40px] md:pb-[60px]">
                {col1Logos.map((logo, i) => <LogoCard key={`set1-${logo.id}-${i}`} type={logo.type} />)}
             </div>
             {/* Set 2 (for seamless loop) */}
             <div className="flex flex-col items-center gap-[40px] md:gap-[60px] pb-[40px] md:pb-[60px]">
                {col1Logos.map((logo, i) => <LogoCard key={`set2-${logo.id}-${i}`} type={logo.type} />)}
             </div>
          </div>

          {/* Scrolling Column 2 (Scrolls Down) */}
          <div className="flex flex-col animate-licenses-down w-[200px]">
             {/* Set 1 */}
             <div className="flex flex-col items-center gap-[40px] md:gap-[60px] pb-[40px] md:pb-[60px]">
                {col2Logos.map((logo, i) => <LogoCard key={`set1-${logo.id}-${i}`} type={logo.type} />)}
             </div>
             {/* Set 2 (for seamless loop) */}
             <div className="flex flex-col items-center gap-[40px] md:gap-[60px] pb-[40px] md:pb-[60px]">
                {col2Logos.map((logo, i) => <LogoCard key={`set2-${logo.id}-${i}`} type={logo.type} />)}
             </div>
          </div>

        </div>

      </div>
    </div>
  );
}