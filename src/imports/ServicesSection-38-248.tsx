import clsx from "clsx";
import imgRectangle3 from "figma:asset/33282c0e4e95790d00a689a440744cee8a520f03.png";
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("h-[77px] relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">{children}</div>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">{children}</div>
    </div>
  );
}
type ContainerTextProps = {
  text: string;
};

function ContainerText({ text }: ContainerTextProps) {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-[352px]">
      <p className="font-['Roboto:Black',sans-serif] font-black leading-none relative shrink-0 text-[#0c182d] text-[48px] tracking-[-0.9px] w-[352px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        {text}
      </p>
      <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
        <Wrapper1 additionalClassNames="w-[352px]">
          <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Regulatory Adherence `}</p>
          <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#0c182d] text-[14px] w-[352px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            {"Fully aligned with CBB Rulebook Volume 5 (HC, FC, and BC Modules)."}
          </p>
        </Wrapper1>
        <Wrapper additionalClassNames="w-[352px]">
          <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Physical Presence `}</p>
          <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#0c182d] text-[14px] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
            {"Established operational headquarters in Manama, Bahrain."}
          </p>
        </Wrapper>
        <Wrapper additionalClassNames="w-[352px]">
          <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`MLRO Independence `}</p>
          <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#0c182d] text-[14px] w-[352px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            {"Directly reporting to the Board of Directors, ensuring local operational sovereignty."}
          </p>
        </Wrapper>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="absolute h-[600px] left-0 rounded-[16px] top-0 w-[579px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16px]">
        <img alt="" className="absolute h-full left-[-36.36%] max-w-none top-0 w-[172.71%]" src={imgRectangle3} />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0">
      <Wrapper1 additionalClassNames="w-[400px]">
        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Regulatory Adherence `}</p>
        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[14px] text-white w-[354px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          {"Fully aligned with CBB Rulebook Volume 5 (HC, FC, and BC Modules)."}
        </p>
      </Wrapper1>
      <Wrapper additionalClassNames="w-[400px]">
        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Physical Presence `}</p>
        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[14px] text-white w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          {"Established operational headquarters in Manama, Bahrain."}
        </p>
      </Wrapper>
      <Wrapper additionalClassNames="w-[400px]">
        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`MLRO Independence `}</p>
        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[14px] text-white w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          {"Directly reporting to the Board of Directors, ensuring local operational sovereignty."}
        </p>
      </Wrapper>
    </div>
  );
}
type ContainerProps = {
  text: string;
  text1: string;
};

function Container({ text, text1 }: ContainerProps) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center justify-center relative shrink-0 text-center w-[1200px]">
      <p className="font-['Roboto:Black',sans-serif] font-black leading-none relative shrink-0 text-[#0c182d] text-[48px] w-[1200px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        {text}
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#6e6e6e] text-[20px] w-[1200px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        {text1}
      </p>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <div className="bg-white relative size-full" data-name="ServicesSection">
      <div className="absolute content-stretch flex flex-col gap-[80px] items-center left-[240px] top-[128px] w-[1440px]">
        <Container text="Licensed Excellence in Payment Services" text1="Seamless Transact secured Bahrain Central Bank licensed Payment Service Provider IPA on Oct 28 2025, uniquely positioned at the intersection of regulatory compliance, technological innovation, and global market expertise." />
        <div className="content-stretch flex gap-[32px] h-[600px] items-center relative shrink-0 w-full">
          <div className="h-[600px] overflow-clip relative rounded-[16px] shrink-0 w-[579px]">
            <Image />
            <div className="absolute bg-[rgba(255,255,255,0.1)] h-[460px] left-[-74px] rounded-[16px] top-[-41px] w-[699px]" data-name="Container" />
            <div className="absolute bg-[#0c182d] blur-[100px] h-[376px] left-[-285px] top-[261px] w-[1057px]" />
            <div className="absolute content-stretch flex flex-col h-[471px] items-start justify-between left-[64px] top-[64px] w-[400px]">
              <div className="bg-[rgba(255,255,255,0.1)] rounded-[100px] shrink-0 size-[80px]" />
              <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-name="Container">
                <p className="font-['Roboto:Black',sans-serif] font-black leading-[40px] relative shrink-0 text-[48px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Bahrain Rooted
                </p>
                <Container1 />
              </div>
            </div>
          </div>
          <div className="h-[600px] relative shrink-0 w-[400px]">
            <div className="absolute bg-[#f1f2f6] h-[600px] left-0 rounded-[16px] top-0 w-[400px]" />
            <div className="absolute content-stretch flex flex-col h-[471px] items-start justify-between left-[22px] top-[64px] w-[400px]">
              <div className="bg-white rounded-[100px] shrink-0 size-[80px]" />
              <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-name="Container">
                <div className="h-[40px] relative shrink-0 w-[400px]" data-name="Heading 3">
                  <p className="absolute font-['Roboto:Black',sans-serif] font-black leading-[40px] left-0 text-[#0c182d] text-[32px] top-[-1px] tracking-[-0.9px] w-[240px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                    Bahrain Rooted
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Container">
                  <Wrapper1 additionalClassNames="w-[400px]">
                    <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Regulatory Adherence `}</p>
                    <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#0c182d] text-[14px] w-[352px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                      Fully aligned with CBB Rulebook Volume 5 (HC, FC, and BC Modules).
                    </p>
                  </Wrapper1>
                  <Wrapper additionalClassNames="w-[400px]">
                    <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Physical Presence `}</p>
                    <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#0c182d] text-[14px] w-[352px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                      Established operational headquarters in Manama, Bahrain.
                    </p>
                  </Wrapper>
                  <Wrapper additionalClassNames="w-[400px]">
                    <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase w-[400px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`MLRO Independence `}</p>
                    <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#0c182d] text-[14px] w-[354px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                      Directly reporting to the Board of Directors, ensuring local operational sovereignty.
                    </p>
                  </Wrapper>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f2f2f4] h-[600px] rounded-[16px] shrink-0 w-[400px]" />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[80px] items-center left-[240px] top-[128px] w-[1440px]">
        <Container text="Licensed Excellence in Payment Services" text1="Seamless Transact secured Bahrain Central Bank licensed Payment Service Provider IPA on Oct 28 2025, uniquely positioned at the intersection of regulatory compliance, technological innovation, and global market expertise." />
        <div className="content-stretch flex gap-[32px] h-[600px] items-center relative shrink-0 w-full">
          <div className="h-[600px] overflow-clip relative rounded-[16px] shrink-0 w-[579px]">
            <Image />
            <div className="absolute bg-[rgba(255,255,255,0.1)] h-[460px] left-[-74px] rounded-[16px] top-[-41px] w-[699px]" data-name="Container" />
            <div className="absolute bg-[#0c182d] blur-[100px] h-[376px] left-[-285px] top-[261px] w-[1057px]" />
            <div className="absolute content-stretch flex flex-col gap-[40px] h-[471px] items-start left-[64px] top-[64px] w-[400px]">
              <div className="bg-[rgba(255,255,255,0.1)] rounded-[100px] shrink-0 size-[80px]" />
              <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-name="Container">
                <p className="font-['Roboto:Black',sans-serif] font-black leading-none relative shrink-0 text-[48px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Bahrain Rooted
                </p>
                <Container1 />
              </div>
            </div>
          </div>
          <div className="h-[600px] relative shrink-0 w-[400px]">
            <div className="absolute bg-[#f1f2f6] h-[600px] left-0 rounded-[16px] top-0 w-[400px]" />
            <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[40px] h-[471px] items-start left-1/2 top-[64px]">
              <div className="bg-white rounded-[100px] shrink-0 size-[80px]" />
              <ContainerText text="Bahrain Rooted" />
            </div>
          </div>
          <div className="h-[600px] relative shrink-0 w-[400px]">
            <div className="absolute bg-[#f1f2f6] h-[600px] left-0 rounded-[16px] top-0 w-[400px]" />
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[40px] h-[471px] items-start left-1/2 top-[calc(50%+0.5px)]">
              <div className="bg-white rounded-[100px] shrink-0 size-[80px]" />
              <ContainerText text="Bahrain Rooted" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}