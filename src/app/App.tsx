import React from 'react';
import { ArrowRight, Menu } from 'lucide-react';
import { PixelBlast } from './components/PixelBlast';
import { PartnerMarquee } from './components/PartnerMarquee';
import { Logo } from './components/Logo';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AcquiringLicensesSection } from './components/AcquiringLicensesSection';
import { Footer } from './components/Footer';
import { ProductOverview } from './components/ProductOverview';
import { ProductDetails } from './components/ProductDetails';
import imgMaskBg2 from "../assets/c17a0c4b1b157ae7ffda5c83a7dad13bee16b6f4.png";

type NavLinkProps = {
  text: string;
  active?: boolean;
};

function NavLink({ text, active = false }: NavLinkProps) {
  return (
    <div
      className={`h-[36px] relative rounded-[16777200px] flex items-center justify-center px-[16px] cursor-pointer transition-colors ${
        active 
          ? 'bg-gradient-to-l from-[#e0fca8] to-[#c5fffc] shadow-[0_2px_10px_rgba(148,191,61,0.25)] text-[#0c182d]' 
          : 'text-foreground/60 hover:text-foreground'
      }`}
    >
      <span className="font-medium text-[14px] leading-[20px] whitespace-nowrap">
        {text}
      </span>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full min-h-screen bg-muted font-['Roboto',sans-serif]">
      {/* Fixed Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 h-[80px] flex items-center justify-between px-6 lg:px-[48px] xl:px-[72px] z-50 pointer-events-auto transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] border-b border-white/20 mt-0 py-0' : 'bg-transparent mt-2 md:mt-4'
        }`}
      >
        <div className="w-full max-w-[1920px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <Logo color="currentColor" className="text-foreground" />

          {/* Desktop Nav Links (Glassmorphism Pill) */}
          <nav className="hidden lg:flex items-center gap-[4px] bg-[rgba(255,255,255,0.4)] backdrop-blur-md px-[7px] py-[1px] rounded-[16777200px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] h-[50px]">
            <NavLink text="Home" active />
            <NavLink text="Solutions" />
            <NavLink text="Developers" />
            <NavLink text="Compliance" />
            <NavLink text="About" />
          </nav>

          {/* Contact Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex bg-foreground hover:bg-foreground/90 transition-colors text-background h-[40px] w-[160px] rounded-[10px] font-medium text-[14px] leading-[20px] items-center justify-center cursor-pointer">
              Contact Us
            </button>
            <button className="lg:hidden p-2 text-foreground bg-background/50 backdrop-blur rounded-md">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Container for Hero Section */}
      <div className="w-full h-[100dvh] min-h-[600px] xl:h-[1000px] relative overflow-hidden bg-background shadow-2xl flex flex-col items-center">
        
        {/* Background Gradient Image */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-50">
          <img 
            src={imgMaskBg2} 
            alt="Background gradient" 
            className="w-full h-full object-cover -scale-y-100" 
          />
        </div>

        {/* Interactive Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <PixelBlast
            variant="circle"
            pixelSize={4}
            color="#94bf3d"
            patternScale={2}
            patternDensity={1}
            pixelSizeJitter={0}
            enableRipples
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid={false}
            liquidStrength={0.12}
            liquidRadius={1.2}
            liquidWobbleSpeed={5}
            speed={0.5}
            edgeFade={0.27}
            transparent
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 w-full max-w-[1920px] h-full pointer-events-none flex flex-col pt-[80px]">
          
          {/* Main Hero Content */}
          <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 text-center pointer-events-auto pb-20 md:pb-32">
            <h1 className="w-full max-w-[1168px] text-[40px] md:text-[60px] xl:text-[80px] font-black text-foreground leading-[1.1] xl:leading-none tracking-tight">
              Rooted in Bahrain,<br />Bridging Global Commerce
            </h1>
            
            <p className="w-full max-w-[720px] mt-6 md:mt-8 text-foreground/80 text-[18px] md:text-[20px] xl:text-[24px] font-normal leading-[1.5]">
              Regulated by the Central Bank of Bahrain, we provide secure, high-performance payment infrastructure for global merchants.
            </p>
            
            <button className="mt-8 md:mt-10 w-[160px] h-[48px] bg-foreground hover:bg-foreground/90 transition-colors text-background rounded-[10px] flex items-center justify-center gap-[12px] text-[18px] font-medium group cursor-pointer shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)]">
              Get Started
              <ArrowRight className="w-5 h-[20px] group-hover:translate-x-1 transition-transform" />
            </button>
          </main>

          {/* Partner Logos Marquee */}
          <PartnerMarquee />
          
        </div>
      </div>

      {/* Services Section */}
      <ServicesSection />

      {/* Product Overview Section */}
      <ProductOverview />

      {/* Product Details Section (Tabbed views and illustrations) */}
      <ProductDetails />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Acquiring Licenses Section */}
      <AcquiringLicensesSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}