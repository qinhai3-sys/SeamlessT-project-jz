import clsx from "clsx";
import imgImage16 from "figma:asset/e85dbe23b516720d4e5c01d75d9911145d4fb7d8.png";
type Frame22ImageImageProps = {
  additionalClassNames?: string;
};

function Frame22ImageImage({ additionalClassNames = "" }: Frame22ImageImageProps) {
  return (
    <div className={clsx("h-[80px] w-[65.333px]", additionalClassNames)}>
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage16} />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-white relative size-full">
      <p className="-translate-x-1/2 absolute font-['Roboto:Black',sans-serif] font-black leading-[64px] left-1/2 text-[#0c182d] text-[48px] text-center top-[94px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100", fontFeatureSettings: "'liga' 0" }}>
        Licensed Excellence in Payment Services
      </p>
      <p className="-translate-x-1/2 absolute font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] left-1/2 text-[#2a384c] text-[18px] text-center top-[190px] w-[1200px]" style={{ fontVariationSettings: "'wdth' 100", fontFeatureSettings: "'liga' 0" }}>{`Seamless Transact secured Bahrain Central Bank licensed Payment Service Provider IPA on Oct 28 2025, uniquely positioned at the intersection of regulatory compliance, technological innovation, and global market expertise. `}</p>
      <div className="-translate-x-1/2 absolute content-stretch flex gap-[120px] items-center left-[calc(50%+1080px)] top-[302px]">
        <div className="bg-[#242424] content-stretch flex flex-col h-[600px] items-start justify-center px-[80px] relative rounded-[40px] shrink-0 w-[1200px]">
          <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full">
            <div className="bg-[#d9d9d9] h-[458px] shrink-0 w-[606px]" />
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative text-white">
              <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[32px] text-center whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                Bahrain Rooted
              </p>
              <div className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[20px] w-[min-content] whitespace-pre-wrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                <p className="mb-0">Regulatory Adherence: Fully aligned with CBB Rulebook Volume 5 (HC, FC, and BC Modules).</p>
                <p className="mb-0">&nbsp;</p>
                <p className="mb-0">Physical Presence: Established operational headquarters in Manama, Bahrain.</p>
                <p className="mb-0">&nbsp;</p>
                <p>MLRO Independence: Directly reporting to the Board of Directors, ensuring local operational sovereignty.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#242424] h-[600px] relative rounded-[40px] shrink-0 w-[960px]">
          <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[40px]" />
        </div>
        <div className="bg-[#242424] h-[600px] rounded-[40px] shrink-0 w-[960px]" />
      </div>
      <div className="-translate-x-1/2 absolute h-[80px] left-[calc(50%-0.33px)] top-[960px] w-[169.333px]">
        <Frame22ImageImage additionalClassNames="absolute left-0 top-0" />
        <div className="absolute flex h-[80px] items-center justify-center left-[104px] top-0 w-[65.333px]">
          <div className="-scale-y-100 flex-none rotate-180">
            <Frame22ImageImage additionalClassNames="relative" />
          </div>
        </div>
      </div>
    </div>
  );
}