import clsx from "clsx";
import svgPaths from "./svg-m4t0ouw0hv";
import imgImageWithFallback from "figma:asset/d8d367f1cb2ad8144d796a03d3cea2f2729774c5.png";
import imgImageWithFallback1 from "figma:asset/305e47e81ec48c8a5138bbc784af106625201afc.png";
import imgImageWithFallback2 from "figma:asset/730fc9e67d25cef7625b1adbcae5562c11f68812.png";

function Button1({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative rounded-[16777200px] shrink-0 size-[48px]">
      <div aria-hidden="true" className="absolute border border-[rgba(12,24,45,0.2)] border-solid inset-0 pointer-events-none rounded-[16777200px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] py-px relative size-full">{children}</div>
    </div>
  );
}
type ContainerProps = {
  additionalClassNames?: string;
};

function Container({ children, additionalClassNames = "" }: React.PropsWithChildren<ContainerProps>) {
  return (
    <div className={clsx("relative w-[386px]", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">{children}</div>
    </div>
  );
}
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("relative shrink-0", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}
type WrapperProps = {
  additionalClassNames?: string;
};

function Wrapper({ children, additionalClassNames = "" }: React.PropsWithChildren<WrapperProps>) {
  return (
    <div className={clsx("relative w-[386px]", additionalClassNames)}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">{children}</div>
    </div>
  );
}

function Icon({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">{children}</g>
      </svg>
    </div>
  );
}

function Text({ children }: React.PropsWithChildren<{}>) {
  return (
    <Wrapper additionalClassNames="h-[20px] shrink-0">
      <p className="absolute font-['Roboto:Bold',sans-serif] font-bold leading-[20px] left-0 text-[#94bf3d] text-[14px] top-[-0.5px] tracking-[0.7px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        {children}
      </p>
    </Wrapper>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[52px] items-center left-[24px] px-[26px] py-[2px] rounded-[16777200px] top-[476px] w-[157.523px]">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(255,255,255,0.8)] border-solid inset-0 pointer-events-none rounded-[16777200px]" />
      <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
          <p className="-translate-x-1/2 absolute font-['Roboto:Medium',sans-serif] font-medium leading-[24px] left-[41px] text-[16px] text-center text-white top-[0.5px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            {"Learn More"}
          </p>
        </div>
      </div>
      <div className="relative shrink-0 size-[16px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <g id="Icon">
            <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
            <path d={svgPaths.p1d405500} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </g>
        </svg>
      </div>
    </div>
  );
}
type HeadingTextProps = {
  text: string;
};

function HeadingText({ text }: HeadingTextProps) {
  return (
    <div className="h-[40px] relative shrink-0 w-full">
      <p className="absolute font-['Roboto:Black',sans-serif] font-black leading-[40px] left-0 text-[36px] text-white top-[-0.5px] tracking-[-0.9px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        {text}
      </p>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <div className="bg-[#e1f5f4] content-stretch flex flex-col items-start pt-[128px] relative size-full" data-name="ServicesSection">
      <div className="h-[943.984px] relative shrink-0 w-full" data-name="Container">
        <div className="absolute content-stretch flex flex-col gap-[24px] h-[167.984px] items-center justify-center left-[435.5px] top-0 w-[1000px]" data-name="Container">
          <Wrapper1 additionalClassNames="h-[57.594px] w-[896.93px]">
            <p className="-translate-x-1/2 absolute font-['Roboto:Black',sans-serif] font-black leading-[57.6px] left-[448px] text-[#0c182d] text-[48px] text-center top-[-0.5px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
              Licensed Excellence in Payment Services
            </p>
          </Wrapper1>
          <Wrapper1 additionalClassNames="h-[86.391px] w-[800px]">
            <p className="-translate-x-1/2 absolute font-['Roboto:Regular',sans-serif] font-normal leading-[28.8px] left-[400.17px] text-[#6e6e6e] text-[18px] text-center top-[-0.5px] w-[798px]" style={{ fontVariationSettings: "'wdth' 100" }}>
              Seamless Transact secured Bahrain Central Bank licensed Payment Service Provider IPA on Oct 28 2025, uniquely positioned at the intersection of regulatory compliance, technological innovation, and global market expertise.
            </p>
          </Wrapper1>
        </div>
        <div className="absolute h-[600px] left-0 overflow-clip top-[247.98px] w-[1871px]" data-name="Container">
          <div className="absolute bg-[rgba(255,255,255,0)] h-[600px] left-[1467.5px] overflow-clip rounded-[32px] shadow-[0px_20px_40px_-15px_rgba(0,0,0,0.1)] top-[0.02px] w-[1000px]" data-name="Container">
            <div className="absolute bg-[#0c182d] h-[600px] left-0 top-0 w-[1000px]" data-name="Container">
              <div className="absolute h-[600px] left-0 opacity-50 top-0 w-[1000px]" data-name="ImageWithFallback">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWithFallback} />
              </div>
              <div className="absolute bg-gradient-to-r from-[rgba(0,0,0,0.8)] h-[600px] left-0 to-[rgba(0,0,0,0.2)] top-0 via-1/2 via-[rgba(0,0,0,0.4)] w-[1000px]" data-name="Container" />
            </div>
            <div className="absolute content-stretch flex items-center left-[-50px] overflow-clip size-[600px] top-0" data-name="Container">
              <div className="h-[192px] shrink-0 w-[555.469px]" data-name="Text" />
            </div>
            <div className="absolute bg-[#00a098] h-[552px] left-[526px] overflow-clip rounded-[24px] shadow-[0px_20px_50px_-10px_rgba(0,160,152,0.6)] top-[24px] w-[450px]" data-name="Container">
              <div className="absolute content-stretch flex flex-col h-[552px] items-start left-0 overflow-clip pt-[32px] px-[32px] top-0 w-[450px]" data-name="Container">
                <div className="content-stretch flex flex-col gap-[32px] h-[446.25px] items-start relative shrink-0 w-full" data-name="Container">
                  <HeadingText text="Asian Tech" />
                  <div className="content-stretch flex flex-col gap-[24px] h-[278.25px] items-start relative shrink-0 w-full" data-name="Container">
                    <Container additionalClassNames="h-[76.75px] shrink-0">
                      <Text>{`Proven Architecture `}</Text>
                      <Wrapper additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
                        <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] left-0 text-[15px] text-[rgba(255,255,255,0.9)] top-0 w-[336px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Powered by high-concurrency, distributed payment systems developed in Asia's leading tech hubs.`}</p>
                      </Wrapper>
                    </Container>
                    <Container additionalClassNames="h-[76.75px] shrink-0">
                      <Text>{`Performance `}</Text>
                      <Wrapper additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
                        <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] left-0 text-[15px] text-[rgba(255,255,255,0.9)] top-0 w-[348px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          Capable of processing millions of transactions per second with 99.99% uptime and sub-second latency.
                        </p>
                      </Wrapper>
                    </Container>
                    <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
                      <Text>{`Future-Proof `}</Text>
                      <Wrapper additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
                        <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] left-0 text-[15px] text-[rgba(255,255,255,0.9)] top-0 w-[377px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          Cloud-native deployment with strict logical data isolation for Bahraini merchant data.
                        </p>
                      </Wrapper>
                    </Container>
                  </div>
                </div>
              </div>
              <div className="absolute bg-gradient-to-t from-[#00a098] h-[144px] left-0 to-[rgba(0,0,0,0)] top-[408px] via-1/2 via-[rgba(0,160,152,0.8)] w-[450px]" data-name="Container" />
              <Button />
            </div>
          </div>
          <div className="absolute bg-[rgba(255,255,255,0)] h-[600px] left-[2499.5px] overflow-clip rounded-[32px] shadow-[0px_20px_40px_-15px_rgba(0,0,0,0.1)] top-[0.02px] w-[1000px]" data-name="Container">
            <div className="absolute bg-[#0c182d] h-[600px] left-0 top-0 w-[1000px]" data-name="Container">
              <div className="absolute h-[600px] left-0 opacity-50 top-0 w-[1000px]" data-name="ImageWithFallback">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWithFallback1} />
              </div>
              <div className="absolute bg-gradient-to-r from-[rgba(0,0,0,0.8)] h-[600px] left-0 to-[rgba(0,0,0,0.2)] top-0 via-1/2 via-[rgba(0,0,0,0.4)] w-[1000px]" data-name="Container" />
            </div>
            <div className="absolute content-stretch flex items-center left-[-50px] overflow-clip size-[600px] top-0" data-name="Container">
              <Wrapper1 additionalClassNames="h-[192px] w-[621.047px]">
                <p className="absolute font-['Roboto:Black',sans-serif] font-black leading-[192px] left-0 text-[240px] text-[rgba(255,255,255,0.1)] top-[0.5px] tracking-[-12px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Global
                </p>
              </Wrapper1>
            </div>
            <div className="absolute bg-[#00a098] h-[552px] left-[526px] overflow-clip rounded-[24px] shadow-[0px_20px_50px_-10px_rgba(0,160,152,0.6)] top-[24px] w-[450px]" data-name="Container">
              <div className="absolute content-stretch flex flex-col h-[552px] items-start left-0 overflow-clip pt-[32px] px-[32px] top-0 w-[450px]" data-name="Container">
                <div className="content-stretch flex flex-col gap-[32px] h-[369.875px] items-start relative shrink-0 w-full" data-name="Container">
                  <HeadingText text="Global Vision" />
                  <div className="content-stretch flex flex-col gap-[24px] h-[201.875px] items-start relative shrink-0 w-full" data-name="Container">
                    <Container additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
                      <Text>{`Management DNA `}</Text>
                      <Wrapper additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
                        <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] left-0 text-[15px] text-[rgba(255,255,255,0.9)] top-0 w-[361px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          20+ years of leadership at major US-funded banks and global payment giants (e.g., Seamless Transact ecosystem).
                        </p>
                      </Wrapper>
                    </Container>
                    <Container additionalClassNames="h-[76.75px] shrink-0">
                      <Text>{`Risk Expertise `}</Text>
                      <Wrapper additionalClassNames="flex-[1_0_0] min-h-px min-w-px">
                        <p className="absolute font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] left-0 text-[15px] text-[rgba(255,255,255,0.9)] top-0 w-[365px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          Deep-seated knowledge in cross-border clearing, multi-currency settlement, and high-risk industry mitigation.
                        </p>
                      </Wrapper>
                    </Container>
                  </div>
                </div>
              </div>
              <div className="absolute bg-gradient-to-t from-[#00a098] h-[144px] left-0 to-[rgba(0,0,0,0)] top-[408px] via-1/2 via-[rgba(0,160,152,0.8)] w-[450px]" data-name="Container" />
              <Button />
            </div>
          </div>
          <div className="absolute bg-[rgba(255,255,255,0)] h-[600px] left-[436px] overflow-clip rounded-[32px] shadow-[0px_20px_40px_-15px_rgba(0,0,0,0.1)] top-[0.02px] w-[1000px]" data-name="Container">
            <div className="absolute bg-[#0c182d] h-[600px] left-0 top-0 w-[1000px]" data-name="Container">
              <div className="absolute h-[600px] left-[-276px] top-0 w-[1000px]" data-name="ImageWithFallback">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageWithFallback2} />
              </div>
            </div>
            <div className="absolute bg-[#0c182d] blur-[50px] h-[1001px] left-[461px] top-[-179px] w-[638px]" />
            <div className="absolute bg-[rgba(255,255,255,0.1)] h-[600px] left-[409px] overflow-clip rounded-br-[24px] rounded-tr-[24px] top-0 w-[591px]" data-name="Container">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+0.5px)] overflow-clip p-[32px] top-[calc(50%+0.25px)] w-[450px]" data-name="Container">
                <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-name="Container">
                  <div className="h-[40px] relative shrink-0 w-full" data-name="Heading 3">
                    <p className="absolute font-['Roboto:Black',sans-serif] font-black leading-[40px] left-0 text-[48px] text-white top-[-0.5px] tracking-[-0.9px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                      Bahrain Rooted
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-name="Container">
                    <Container additionalClassNames="h-[76.75px] shrink-0">
                      <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Regulatory Adherence `}</p>
                      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.9)] w-[366px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        Fully aligned with CBB Rulebook Volume 5 (HC, FC, and BC Modules).
                      </p>
                    </Container>
                    <Container additionalClassNames="h-[76.75px] shrink-0">
                      <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`Physical Presence `}</p>
                      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.9)] w-[331px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        Established operational headquarters in Manama, Bahrain.
                      </p>
                    </Container>
                    <div className="relative shrink-0 w-[386px]" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
                        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#94bf3d] text-[20px] tracking-[0.7px] uppercase whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`MLRO Independence `}</p>
                        <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[24.375px] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.9)] w-[381px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          Directly reporting to the Board of Directors, ensuring local operational sovereignty.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex gap-[16px] h-[48px] items-center justify-center left-[879.5px] top-[895.98px] w-[112px]" data-name="Container">
          <Button1>
            <Icon>
              <path d="M15 18L9 12L15 6" id="Vector" stroke="var(--stroke-0, #0C182D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </Icon>
          </Button1>
          <Button1>
            <Icon>
              <path d="M9 18L15 12L9 6" id="Vector" stroke="var(--stroke-0, #0C182D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </Icon>
          </Button1>
        </div>
      </div>
    </div>
  );
}