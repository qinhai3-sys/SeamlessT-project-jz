import clsx from "clsx";
import svgPaths from "./svg-9scgzgsbsl";
import imgMaskBg1 from "figma:asset/c17a0c4b1b157ae7ffda5c83a7dad13bee16b6f4.png";
import { imgGroup, imgGroup1 } from "./svg-qlvcg";
type Frame7TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Frame7Text({ text, additionalClassNames = "" }: Frame7TextProps) {
  return (
    <div style={{ fontVariationSettings: "'wdth' 100" }} className={clsx("flex flex-col justify-center relative shrink-0", additionalClassNames)}>
      <p className="leading-[normal]">{text}</p>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <div className="absolute h-[33.088px] left-[120px] top-[23.46px] w-[104.707px]">
        <div className="absolute inset-[0_-0.17%_-0.54%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 104.886 33.2669">
            <g id="Group 19">
              <path d={svgPaths.p24f65880} fill="var(--fill-0, #94BF3D)" id="Vector (Stroke)" />
              <g id="Group">
                <path d={svgPaths.p22affe80} fill="var(--fill-0, #00A098)" id="Vector" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
                <path d={svgPaths.p3b3bbd80} fill="var(--fill-0, #00A098)" id="Vector_2" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
                <path d={svgPaths.p29794ff0} fill="var(--fill-0, #00A098)" id="Vector_3" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
                <path d={svgPaths.p392f4200} fill="var(--fill-0, #00A098)" id="Vector_4" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
                <path d={svgPaths.pae8fc70} fill="var(--fill-0, #00A098)" id="Vector_5" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
                <path d={svgPaths.p3d2a2100} fill="var(--fill-0, #00A098)" id="Vector_6" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
                <path d={svgPaths.p79f4300} fill="var(--fill-0, #00A098)" id="Vector_7" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
                <path d={svgPaths.p198b4600} fill="var(--fill-0, #00A098)" id="Vector_8" stroke="var(--stroke-0, #00A098)" strokeMiterlimit="10" strokeWidth="0.358414" />
              </g>
              <g id="Group_2">
                <path d={svgPaths.p1592300} fill="var(--fill-0, #0C182D)" id="Vector_9" />
                <path d={svgPaths.p314b3400} fill="var(--fill-0, #0C182D)" id="Vector_10" />
                <path d={svgPaths.p10ab7400} fill="var(--fill-0, #0C182D)" id="Vector_11" />
                <path d={svgPaths.p3445e100} fill="var(--fill-0, #0C182D)" id="Vector_12" />
                <path d={svgPaths.p20f4cf00} fill="var(--fill-0, #0C182D)" id="Vector_13" />
                <path d={svgPaths.p492e300} fill="var(--fill-0, #0C182D)" id="Vector_14" />
                <path d={svgPaths.p729c480} fill="var(--fill-0, #0C182D)" id="Vector_15" />
                <path d={svgPaths.p33675c00} fill="var(--fill-0, #0C182D)" id="Vector_16" />
              </g>
            </g>
          </svg>
        </div>
      </div>
      <div className="absolute bg-white h-[880px] left-0 top-0 w-[1920px]" />
      <div className="-translate-x-1/2 absolute bg-[#d9d9d9] h-[80px] left-1/2 top-0 w-[1920px]" />
      <div className="-translate-x-1/2 absolute content-stretch flex font-['Roboto:Medium',sans-serif] font-medium gap-[64px] items-start leading-[0] left-[calc(50%+0.5px)] text-[18px] top-[29.5px] whitespace-nowrap">
        <Frame7Text text="Home" additionalClassNames="text-[#0c182d]" />
        <Frame7Text text="Solutions" additionalClassNames="text-[#6e6e6e]" />
        <Frame7Text text="Developers" additionalClassNames="text-[#6e6e6e]" />
        <div className="flex flex-col justify-center relative shrink-0 text-[#6e6e6e]" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[normal]">{` Compliance`}</p>
        </div>
        <Frame7Text text="About" additionalClassNames="text-[#6e6e6e]" />
      </div>
      <div className="absolute h-[775.865px] left-[-7px] top-[80px] w-[1944.042px]" data-name="mask-bg 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMaskBg1} />
      </div>
      <div className="absolute bg-[#0c182d] content-stretch flex h-[40px] items-center justify-center left-[1640px] rounded-[8px] top-[20px] w-[160px]">
        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[32px] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          Cotant Us
        </p>
      </div>
      <div className="-translate-x-1/2 absolute font-['Roboto:Black',sans-serif] font-black leading-[64px] left-[calc(50%-5.5px)] text-[#0c182d] text-[48px] text-center top-[345px] w-[631px] whitespace-pre-wrap" style={{ fontVariationSettings: "'wdth' 100", fontFeatureSettings: "'liga' 0" }}>
        <p className="mb-0">{`Rooted in Bahrain, `}</p>
        <p>Bridging Global Commerce</p>
      </div>
      <p className="-translate-x-1/2 absolute font-['Roboto:Regular',sans-serif] font-normal h-[64px] leading-[32px] left-[calc(50%+0.5px)] text-[#2a384c] text-[18px] text-center top-[494px] w-[523px]" style={{ fontVariationSettings: "'wdth' 100", fontFeatureSettings: "'liga' 0" }}>
        Regulated by the Central Bank of Bahrain, we provide secure, high-performance payment infrastructure for global merchants.
      </p>
      <div className="-translate-x-1/2 absolute bg-[#0c182d] content-stretch flex flex-col h-[40px] items-start left-1/2 pl-[20px] pr-[19px] py-[4px] rounded-[8px] top-[615px] w-[160px]">
        <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
          <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[32px] relative shrink-0 text-[18px] text-center text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            Get Started
          </p>
          <div className="relative shrink-0 size-[24px]" data-name="arrow/arrow-right">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="arrow/arrow-right">
                <g id="Vector">
                  <path d={svgPaths.p39cbcc80} fill="white" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[32px] h-[80px] left-[360px] w-[1200px]">
        <div className="-translate-x-1/2 absolute content-stretch flex gap-[32px] items-center left-[calc(50%-0.38px)] top-[8px]">
          <div className="h-[64px] overflow-clip relative shrink-0 w-[136.615px]" data-name="credimax">
            <div className="absolute contents inset-[33.66%_0]" data-name="Clip path group">
              <div className="absolute inset-[33.66%_0_33.65%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[136.615px_20.921px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 136.616 20.9213">
                  <g id="Group">
                    <path d={svgPaths.p2b96ba00} fill="var(--fill-0, #5F6170)" id="Vector" />
                    <path d={svgPaths.p13282b80} fill="var(--fill-0, #5F6170)" id="Vector_2" />
                    <path d={svgPaths.p2c86c200} fill="var(--fill-0, #5F6170)" id="Vector_3" />
                    <path d={svgPaths.pdc32100} fill="var(--fill-0, #5F6170)" id="Vector_4" />
                    <path d={svgPaths.p385c6880} fill="var(--fill-0, #5F6170)" id="Vector_5" />
                    <path d={svgPaths.p2bbf3280} fill="var(--fill-0, #5F6170)" id="Vector_6" />
                    <path d={svgPaths.p13cab880} fill="var(--fill-0, #5F6170)" id="Vector_7" />
                    <path d={svgPaths.p26921780} fill="var(--fill-0, #5F6170)" id="Vector_8" />
                    <path d={svgPaths.p326cccc0} fill="var(--fill-0, #5F6170)" id="Vector_9" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <div className="h-[64px] overflow-clip relative shrink-0 w-[174.769px]" data-name="khaleej">
            <div className="absolute inset-[21.63%_13.87%_29.47%_-0.01%]" data-name="Сгруппировать_295">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 150.544 31.2946">
                <g id="Ð¡Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ_295">
                  <g id="Ð¡Ð³ÑÑÐ¿Ð¿Ð¸ÑÐ¾Ð²Ð°ÑÑ_1">
                    <path d={svgPaths.p6316100} fill="var(--fill-0, #5F6170)" id="ÐÑÑÐ¼Ð¾ÑÐ³Ð¾Ð»ÑÐ½Ð¸Ðº_1" />
                    <path d={svgPaths.p27cd3200} fill="var(--fill-0, #5F6170)" id="ÐÑÑÐ¼Ð¾ÑÐ³Ð¾Ð»ÑÐ½Ð¸Ðº_2" />
                    <path d={svgPaths.pcd6ec00} fill="var(--fill-0, #5F6170)" id="ÐÑÑÐ¼Ð¾ÑÐ³Ð¾Ð»ÑÐ½Ð¸Ðº_3" />
                  </g>
                  <path clipRule="evenodd" d={svgPaths.p32610c00} fill="var(--fill-0, #5F6170)" fillRule="evenodd" id="ÐÐ¾Ð½ÑÑÑ_1" />
                </g>
              </svg>
            </div>
          </div>
          <div className="h-[64px] overflow-clip relative shrink-0 w-[77.538px]" data-name="sgb">
            <div className="absolute contents inset-[34.26%_0.09%_31.4%_0]" data-name="Clip path group">
              <div className="absolute inset-[34.26%_0.09%_31.38%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[77.472px_21.983px]" data-name="Group" style={{ maskImage: `url('${imgGroup1}')` }}>
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 77.4721 21.9924">
                  <g id="Group">
                    <path d={svgPaths.p289c9000} fill="var(--fill-0, #5F6170)" id="Vector" />
                    <path d={svgPaths.p5430700} fill="var(--fill-0, #5F6170)" id="Vector_2" />
                    <path d={svgPaths.p28937400} fill="var(--fill-0, #5F6170)" id="Vector_3" />
                    <path d={svgPaths.p9c990f0} fill="var(--fill-0, #5F6170)" id="Vector_4" />
                    <path d={svgPaths.p22689100} fill="var(--fill-0, #5F6170)" id="Vector_5" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <div className="h-[64px] relative shrink-0 w-[62.769px]" data-name="visa">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 62.7692 64">
              <g clipPath="url(#clip0_4_234)" id="visa">
                <path d={svgPaths.p1a535d00} fill="var(--fill-0, #5F6170)" id="Vector" />
              </g>
              <defs>
                <clipPath id="clip0_4_234">
                  <rect fill="white" height="64" width="62.7692" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className="h-[64px] relative shrink-0 w-[41.846px]" data-name="mastercard">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.8462 64">
              <g clipPath="url(#clip0_4_237)" id="mastercard">
                <path d={svgPaths.p448df80} fill="var(--fill-0, #5F6170)" id="Vector" />
              </g>
              <defs>
                <clipPath id="clip0_4_237">
                  <rect fill="white" height="64" width="41.8462" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className="h-[64px] relative shrink-0 w-[32px]" data-name="mastercard">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 64">
              <g clipPath="url(#clip0_4_279)" id="mastercard">
                <path d={svgPaths.p9181880} fill="var(--fill-0, #5F6170)" id="Vector" />
              </g>
              <defs>
                <clipPath id="clip0_4_279">
                  <rect fill="white" height="64" width="32" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <div className="h-[64px] overflow-clip relative shrink-0 w-[32px]" data-name="tenpay">
            <div className="absolute inset-[45.66%_44.4%_47.53%_40.32%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.88993 4.35781">
                <path d={svgPaths.p1bb72880} fill="var(--fill-0, #5F6170)" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[32.4%_11.35%_25.73%_9.26%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.4053 26.8003">
                <path d={svgPaths.p3f126100} fill="var(--fill-0, #5F6170)" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[25.73%_14.71%_38.25%_0]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.2935 23.0552">
                <path d={svgPaths.p39f21800} fill="var(--fill-0, #5F6170)" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[38.64%_2.91%_32.85%_82.63%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.62542 18.2493">
                <path d={svgPaths.p187e9d80} fill="var(--fill-0, #5F6170)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="h-[64px] overflow-clip relative shrink-0 w-[35.692px]" data-name="benefit">
            <div className="absolute bottom-[10.87%] left-0 top-[10.87%] w-[35.307px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.3071 50.0849">
                <g id="Group 1">
                  <path d={svgPaths.p2adcff80} fill="var(--fill-0, #5F6170)" id="Vector" />
                  <path d={svgPaths.p26661700} fill="var(--fill-0, #5F6170)" id="Vector_2" />
                  <path d={svgPaths.p21b2e472} fill="var(--fill-0, #5F6170)" id="Vector_3" />
                  <path d={svgPaths.p2907eb80} fill="var(--fill-0, #5F6170)" id="Vector_4" />
                  <path d={svgPaths.p1cddb740} fill="var(--fill-0, #5F6170)" id="Vector_5" />
                  <path d={svgPaths.p2a3abe00} fill="var(--fill-0, #5F6170)" id="Vector_6" />
                  <path d={svgPaths.p19aa7100} fill="var(--fill-0, #5F6170)" id="Vector_7" />
                  <path d={svgPaths.p3a714880} fill="var(--fill-0, #5F6170)" id="Vector_8" />
                  <path d={svgPaths.pc606c00} fill="var(--fill-0, #5F6170)" id="Vector_9" />
                  <path d={svgPaths.p2a1b5900} fill="var(--fill-0, #5F6170)" id="Vector_10" />
                  <path d={svgPaths.p16f77b00} fill="var(--fill-0, #5F6170)" id="Vector_11" />
                  <path d={svgPaths.p1a623800} fill="var(--fill-0, #5F6170)" id="Vector_12" />
                  <path d={svgPaths.p28ebbb80} fill="var(--fill-0, #5F6170)" id="Vector_13" />
                  <path d={svgPaths.pb3ceb00} fill="var(--fill-0, #5F6170)" id="Vector_14" />
                  <path d={svgPaths.p12489070} fill="var(--fill-0, #5F6170)" id="Vector_15" />
                  <path d={svgPaths.p1a4d7af0} fill="var(--fill-0, #5F6170)" id="Vector_16" />
                  <path d={svgPaths.p32de2880} fill="var(--fill-0, #5F6170)" id="Vector_17" />
                  <path d={svgPaths.p3637dd00} fill="var(--fill-0, #5F6170)" id="Vector_18" />
                  <path d={svgPaths.p1712aa80} fill="var(--fill-0, #5F6170)" id="Vector_19" />
                  <path d={svgPaths.p3e849c80} fill="var(--fill-0, #5F6170)" id="Vector_20" />
                  <path d={svgPaths.p24e65cb0} fill="var(--fill-0, #5F6170)" id="Vector_21" />
                  <path d={svgPaths.p3ef79d00} fill="var(--fill-0, #5F6170)" id="Vector_22" />
                  <path d={svgPaths.p3b8abc00} fill="var(--fill-0, #5F6170)" id="Vector_23" />
                  <path d={svgPaths.p1df09e00} fill="var(--fill-0, #5F6170)" id="Vector_24" />
                  <path d={svgPaths.p25f61700} fill="var(--fill-0, #5F6170)" id="Vector_25" />
                  <path d={svgPaths.p3b70bb80} fill="var(--fill-0, #5F6170)" id="Vector_26" />
                  <path d={svgPaths.p16791f00} fill="var(--fill-0, #5F6170)" id="Vector_27" />
                  <path d={svgPaths.p310ef100} fill="var(--fill-0, #5F6170)" id="Vector_28" />
                  <path d={svgPaths.p25914100} fill="var(--fill-0, #5F6170)" id="Vector_29" />
                  <path d={svgPaths.p34043180} fill="var(--fill-0, #5F6170)" id="Vector_30" />
                  <path d={svgPaths.p3ea5cb80} fill="var(--fill-0, #5F6170)" id="Vector_31" />
                  <path d={svgPaths.p149df800} fill="var(--fill-0, #5F6170)" id="Vector_32" />
                  <path d={svgPaths.pb453c00} fill="var(--fill-0, #5F6170)" id="Vector_33" />
                  <path d={svgPaths.p21b77f70} fill="var(--fill-0, #5F6170)" id="Vector_34" />
                  <path d={svgPaths.p27d84800} fill="var(--fill-0, #5F6170)" id="Vector_35" />
                  <path d={svgPaths.p18282d00} fill="var(--fill-0, #5F6170)" id="Vector_36" />
                  <path d={svgPaths.p12930500} fill="var(--fill-0, #5F6170)" id="Vector_37" />
                  <path d={svgPaths.p32c878f2} fill="var(--fill-0, #5F6170)" id="Vector_38" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}