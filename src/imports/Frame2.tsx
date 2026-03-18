function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Roboto:Black',sans-serif] font-black leading-[61.6px] relative shrink-0 text-[56px] text-white tracking-[-1.4px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Global Acquiring
      </p>
      <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#c7ff57] text-[20px] tracking-[0.5px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        PRODUCT OVERVIEW
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[29.25px] relative shrink-0 text-[18px] text-[rgba(255,255,255,0.7)] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Facilitate online payment via card, e-wallet, bank transfer, instant payment and other alternative payment methods – Collection on Behalf Of (COBO)
      </p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[113.38px] size-[18px] top-[12.43px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Icon">
          <path d="M6.75 13.5L11.25 9L6.75 4.5" id="Vector" stroke="var(--stroke-0, #0C182D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#c7ff57] h-[42.857px] relative rounded-[19174000px] shadow-[0px_0px_15px_0px_rgba(148,191,61,0.3)] shrink-0 w-[155.375px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Roboto:Medium',sans-serif] font-medium leading-[24px] left-[65px] text-[#0c182d] text-[16px] text-center top-[9.71px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Learn More
      </p>
      <Icon />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[51px] items-start left-[362px] top-[326px] w-[674px]">
      <Frame2 />
      <Button />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[rgba(199,255,87,0.1)] content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[19174000px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#c7ff57] border-[0.571px] border-solid inset-0 pointer-events-none rounded-[19174000px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[#c7ff57] text-[14px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Global Acquiring
      </p>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[19174000px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.571px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[19174000px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Global Payout
      </p>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[19174000px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.571px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[19174000px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Risk Management
      </p>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[20px] py-[10px] relative rounded-[19174000px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.571px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[19174000px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        Web3 Payment
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[16px] items-center left-1/2 top-[128px]">
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#0c182d] relative size-full">
      <Frame3 />
      <Frame1 />
    </div>
  );
}