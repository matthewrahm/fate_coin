import { AudioToggle } from "@/components/ui/audio-toggle";
import { InkGrain } from "@/components/ui/ink-grain";
import { GradientBlobs } from "@/components/ui/gradient-blobs";
import { Particles } from "@/components/ui/particles";
import { StatsTicker } from "@/components/ui/stats-ticker";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SectionDivider } from "@/components/ui/section-divider";
import { Hero } from "@/components/sections/hero";
import { Banner } from "@/components/sections/banner";
import { Prophecy } from "@/components/sections/prophecy";
import { Manifesto } from "@/components/sections/manifesto";
import { TheTruth } from "@/components/sections/the-truth";
import { ImageBreak } from "@/components/sections/image-break";
import { QuoteOne } from "@/components/sections/quote-one";
import { CommunityPillars } from "@/components/sections/community-pillars";
import { HowToBuy } from "@/components/sections/how-to-buy";
import { FateOracle } from "@/components/sections/fate-oracle";
import { QuoteTwo } from "@/components/sections/quote-two";
import { TheWall } from "@/components/sections/the-wall";
import { TheCreed } from "@/components/sections/the-creed";
import { FooterSection } from "@/components/sections/footer-section";

export default function Home() {
  return (
    <>
      <GradientBlobs />
      <Particles />
      <InkGrain />
      <AudioToggle />
      <StatsTicker />
      <ScrollProgress />
      <main className="max-w-[1440px] mx-auto relative z-[2]">
        <Hero />
        <Banner />
        <SectionDivider rune="ᚠ" label="Destiny" />
        <Prophecy />
        <SectionDivider rune="ᚱ" label="Journey" />
        <Manifesto />
        <SectionDivider rune="ᚨ" label="Wisdom" />
        <TheTruth />
        <ImageBreak
          src="/images/IMG_6728.jpeg"
          alt="Silver figure contemplating above the clouds"
        />
        <SectionDivider rune="ᛏ" label="Honor" />
        <QuoteOne />
        <SectionDivider rune="ᛉ" label="Protection" />
        <CommunityPillars />
        <SectionDivider rune="ᛊ" label="Light" />
        <HowToBuy />
        <SectionDivider rune="ᚲ" label="Torch" />
        <FateOracle />
        <ImageBreak
          src="/images/PNG image (1).jpeg"
          alt="Glowing figure standing among the stars"
        />
        <SectionDivider rune="ᚾ" label="Necessity" />
        <QuoteTwo />
        <SectionDivider rune="ᛗ" label="Fellowship" />
        <TheWall />
        <SectionDivider rune="ᛟ" label="Legacy" />
        <TheCreed />
        <FooterSection />
      </main>
    </>
  );
}
