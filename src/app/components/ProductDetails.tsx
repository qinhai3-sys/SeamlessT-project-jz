import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const productDetailsData = [
  {
    id: 'global-acquiring',
    tabLabel: 'Global Acquiring',
    title: 'Global Acquiring',
    overview: 'PRODUCT OVERVIEW',
    description: 'Facilitate online payment via card, e-wallet, bank transfer, instant payment and other alternative payment methods – Collection on Behalf Of (COBO)',
    image: 'https://images.unsplash.com/photo-1684610529682-553625a1ffed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG9iYWwlMjBkaWdpdGFsJTIwcGF5bWVudCUyMG5ldHdvcmslMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzM4MDc4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'global-payout',
    tabLabel: 'Global Payout',
    title: 'Global Payout',
    overview: 'PRODUCT OVERVIEW',
    description: 'Seamless cross-border payouts to bank accounts, digital wallets, and cards globally with optimized routing and competitive FX rates.',
    image: 'https://images.unsplash.com/photo-1642751226315-e6dc6b47fd54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYWJzdHJhY3QlMjBtb25leSUyMHRyYW5zZmVyJTIwZ3JhcGh8ZW58MXx8fHwxNzczODA3ODI5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'risk-management',
    tabLabel: 'Risk Management',
    title: 'Risk Management',
    overview: 'PRODUCT OVERVIEW',
    description: 'Advanced fraud detection and prevention system utilizing machine learning to protect your transactions and maximize approval rates.',
    image: 'https://images.unsplash.com/photo-1639503547276-90230c4a4198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5JTIwZGF0YSUyMHJpc2slMjBzaGllbGQlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzM4MDc4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'web3-payment',
    tabLabel: 'Web3 Payment',
    title: 'Web3 Payment',
    overview: 'PRODUCT OVERVIEW',
    description: 'Accept cryptocurrencies and fiat seamlessly. Bridge the gap between traditional finance and decentralized web3 ecosystems.',
    image: 'https://images.unsplash.com/photo-1669060534046-6271062c85b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIzJTIwYmxvY2tjaGFpbiUyMGNyeXB0byUyMG5lb24lMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzM4MDc4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function ProductDetails() {
  const [activeTabId, setActiveTabId] = useState(productDetailsData[0].id);

  // Listen for custom event to change product from ProductOverview
  useEffect(() => {
    const handleProductChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setActiveTabId(customEvent.detail);
      }
    };

    window.addEventListener('changeProduct', handleProductChange);
    return () => window.removeEventListener('changeProduct', handleProductChange);
  }, []);

  const activeProduct = productDetailsData.find(p => p.id === activeTabId) || productDetailsData[0];

  return (
    <div id="product-details" className="bg-[#0C182D] relative w-full flex flex-col items-center justify-start pt-16 pb-16 min-h-[85vh] scroll-mt-24">
      {/* Tabs */}
      <div className="flex gap-[16px] items-center mb-8 md:mb-12 flex-wrap justify-center px-4 z-10 relative mt-8">
        {productDetailsData.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTabId(tab.id)}
              className={`content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-full shrink-0 transition-all duration-300 cursor-pointer ${
                isActive ? 'bg-[rgba(148,191,61,0.1)]' : 'hover:bg-[rgba(255,255,255,0.05)]'
              }`}
            >
              <div 
                aria-hidden="true" 
                className={`absolute border-[0.571px] border-solid inset-0 pointer-events-none rounded-full transition-colors duration-300 ${
                  isActive ? 'border-[#94BF3D]' : 'border-[rgba(255,255,255,0.1)]'
                }`} 
              />
              <p 
                className={`font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-center whitespace-nowrap transition-colors duration-300 ${
                  isActive ? 'text-[#94BF3D]' : 'text-[rgba(255,255,255,0.6)]'
                }`}
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                {tab.tabLabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Content Area with Animation */}
      <div className="w-full max-w-[1200px] px-6 md:px-12 relative z-10 flex-1 flex flex-col justify-center mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center"
          >
            {/* Left Side: Text */}
            <div className="flex flex-col gap-[20px] items-start relative shrink-0 w-full">
              <p 
                className="font-['Roboto:Black',sans-serif] font-black leading-[1.1] md:leading-[61.6px] text-[40px] md:text-[56px] text-white tracking-[-1.4px] w-full" 
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                {activeProduct.title}
              </p>
              
              <p 
                className="font-['Roboto:Bold',sans-serif] font-bold leading-[28px] text-[#94BF3D] text-[18px] md:text-[20px] tracking-[0.5px] w-full uppercase" 
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                {activeProduct.overview}
              </p>
              
              <p 
                className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.6] md:leading-[29.25px] text-[16px] md:text-[18px] text-[rgba(255,255,255,0.7)] w-full max-w-[540px]" 
                style={{ fontVariationSettings: "'wdth' 100" }}
              >
                {activeProduct.description}
              </p>

              <button className="mt-8 bg-[#94BF3D] h-[42.857px] relative rounded-full shadow-[0px_0px_15px_0px_rgba(148,191,61,0.3)] flex items-center justify-center gap-2 px-6 shrink-0 hover:scale-105 hover:shadow-[0px_0px_25px_0px_rgba(148,191,61,0.5)] transition-all duration-300 group cursor-pointer">
                <span 
                  className="font-['Roboto:Medium',sans-serif] font-medium leading-[24px] text-[#0C182D] text-[16px] text-center" 
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  Learn More
                </span>
                <ChevronRight className="w-[18px] h-[18px] text-[#0C182D] group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
              </button>
            </div>

            {/* Right Side: Illustration */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-[rgba(255,255,255,0.05)] bg-[#0C182D]"
            >
              {/* Optional glowing effect behind the image to match the brand */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#94BF3D]/20 to-[#00A098]/20 mix-blend-overlay z-10 pointer-events-none" />
              
              <ImageWithFallback
                src={activeProduct.image}
                alt={`${activeProduct.title} Illustration`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Bottom Spacer to keep content centered */}
      <div className="hidden lg:block h-8" />
    </div>
  );
}
