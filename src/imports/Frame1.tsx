import imgImage18 from "figma:asset/84a40bd3e9154c734d166fad6da6bc0da9caf02c.png";
import { imgImage17 } from "./svg-if65x";

function MaskGroup() {
  return (
    <div className="absolute contents left-[566px] top-[1000px]" data-name="Mask group">
      <div className="absolute flex h-[645px] items-center justify-center left-[571px] top-[1005px] w-[723px]">
        <div className="-scale-y-100 flex-none">
          <div className="h-[645px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5px_-5px] mask-size-[780px_679px] opacity-15 relative w-[723px]" data-name="image 17" style={{ maskImage: `url('${imgImage17}')` }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[135.61%] left-[-31.61%] max-w-none top-[-8.83%] w-[161.3%]" src={imgImage18} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] content-stretch flex h-[64px] items-center justify-center left-[1388px] px-[7px] py-px rounded-[16px] top-[651px] w-[240px]">
      <div aria-hidden="true" className="absolute border border-[#7dfff8] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[63.769px] relative shrink-0 text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Risk Management
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] content-stretch flex h-[64px] items-center justify-center left-[1171px] px-[7px] py-px rounded-[16px] top-[929px] w-[240px]">
      <div aria-hidden="true" className="absolute border border-[#7dfff8] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[63.769px] relative shrink-0 text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Web3 Payment
      </p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] content-stretch flex h-[64px] items-center justify-center left-[318px] px-[7px] py-px rounded-[16px] top-[607px] w-[240px]">
      <div aria-hidden="true" className="absolute border border-[#7dfff8] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[63.769px] relative shrink-0 text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Global Payout `}</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] content-stretch flex h-[64px] items-center justify-center left-[570px] px-[7px] py-px rounded-[16px] top-[304px] w-[240px]">
      <div aria-hidden="true" className="absolute border border-[#7dfff8] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[63.769px] relative shrink-0 text-[24px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Global Acquiring `}</p>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#0c182d] relative size-full">
      <MaskGroup />
      <div className="absolute h-[645px] left-[571px] top-[360px] w-[723px]" data-name="image 16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[135.61%] left-[-31.61%] max-w-none top-[-8.83%] w-[161.3%]" src={imgImage18} />
        </div>
      </div>
      <Frame3 />
      <Frame4 />
      <Frame2 />
      <Frame1 />
      <p className="-translate-x-1/2 absolute font-['Roboto:Black',sans-serif] font-black leading-none left-[933px] text-[48px] text-center text-white top-[128px] w-[1200px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Product Overview
      </p>
    </div>
  );
}