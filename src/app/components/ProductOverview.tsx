import { useState } from 'react';
import { motion } from 'motion/react';
import imgImage18 from "../../assets/84a40bd3e9154c734d166fad6da6bc0da9caf02c.png";
import { ShapeGrid } from './ShapeGrid';
import Magnet from './Magnet';

const products = [
  {
    id: 'global-acquiring',
    title: 'Global Acquiring',
    position: { top: '-48px', left: '29px' }
  },
  {
    id: 'global-payout',
    title: 'Global Payout',
    position: { top: '255px', left: '-223px' }
  },
  {
    id: 'risk-management',
    title: 'Risk Management',
    position: { top: '299px', left: '847px' }
  },
  {
    id: 'web3-payment',
    title: 'Web3 Payment',
    position: { top: '577px', left: '630px' }
  }
];

export function ProductOverview() {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const handleProductClick = (id: string) => {
    // Dispatch event to update ProductDetails tab
    window.dispatchEvent(new CustomEvent('changeProduct', { detail: id }));
    
    // Smooth scroll to the details section
    const detailsSection = document.getElementById('product-details');
    if (detailsSection) {
      detailsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#0C182D] relative w-full min-h-[900px] flex flex-col items-center justify-center overflow-hidden py-24">
      <div 
        className="absolute inset-0 z-0 opacity-60"
        style={{
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 45%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse at center, black 45%, transparent 75%)'
        }}
      >
        <ShapeGrid 
          speed={0}
          direction="right"
          borderColor="rgba(255, 255, 255, 0.04)"
          hoverFillColor="#94BF3D"
          squareSize={59}
          shape="square"
          hoverTrailAmount={0}
        />
      </div>

      {/* Title */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-['Roboto:Black',sans-serif] font-black leading-none text-[32px] md:text-[48px] text-center text-white mb-24 z-10" 
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        Product Overview
      </motion.p>

      {/* Group Container for Monitor and Cards */}
      <div className="relative w-[723px] h-[645px] mt-16 flex-shrink-0 origin-center transform scale-[0.3] sm:scale-[0.45] md:scale-[0.6] lg:scale-[0.8] xl:scale-[0.9] 2xl:scale-100 transition-transform duration-300">
        
        {/* Central Computer Image */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img 
              alt="Product Display Monitor" 
              className="absolute h-[135.61%] left-[-31.61%] max-w-none top-[-8.83%] w-[161.3%]" 
              src={imgImage18} 
            />
          </div>
        </motion.div>

        {/* Floating Product Cards */}
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.5, 
              delay: 0.4 + index * 0.1,
              type: 'spring',
              stiffness: 100
            }}
            className="absolute z-10"
            style={{ 
              top: product.position.top, 
              left: product.position.left,
            }}
          >
            <Magnet padding={50} magnetStrength={50} wrapperClassName="flex">
              <div
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                onClick={() => handleProductClick(product.id)}
                className="bg-[#0C182D] flex h-[48px] items-center justify-center px-[4px] py-px rounded-[12px] w-[180px] cursor-pointer transition-all duration-300 hover:scale-105 hover:-translate-y-2 relative"
                style={{ 
                  boxShadow: hoveredProduct === product.id 
                    ? '0 0 30px rgba(0,160,152,0.5)' 
                    : 'none'
                }}
              >
                <div 
                  aria-hidden="true" 
                  className="absolute border border-solid inset-0 pointer-events-none rounded-[12px] transition-colors duration-300"
                  style={{ 
                    borderColor: hoveredProduct === product.id ? '#94BF3D' : '#00A098'
                  }}
                />
                <p 
                  className="font-['Roboto:Medium',sans-serif] font-medium leading-[48px] relative shrink-0 text-[18px] text-white whitespace-nowrap" 
                  style={{ fontVariationSettings: "'wdth' 100" }}
                >
                  {product.title}
                </p>
              </div>
            </Magnet>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
