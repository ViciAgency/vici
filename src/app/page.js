import Contact from "@/components/sections/contact";
import Faq from "@/components/sections/faq";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import Manifesto from "@/components/sections/manifesto";
import Pricing from "@/components/sections/pricing";
import Services from "@/components/sections/services";
import { About, SmallOnPurpose } from "@/components/sections/studio";
import Tokyo from "@/components/sections/tokyo";
import Tools from "@/components/sections/tools";
import SectionJumps from "@/components/section-jumps";
import StructuredData from "@/components/structured-data";

// The canonical URL tells search engines that www.viciagency.jp is the main
// address. The rest of the homepage's tags come from src/app/layout.js.
export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    // overflow: clip (not hidden) stops the sideways-moving strips from causing
    // horizontal scroll, without breaking position: sticky inside the page.
    <div className="w-full overflow-clip bg-ink font-sans text-ink">
      <StructuredData />
      <SectionJumps />
      <Header current="/" />
      <main>
        <Hero />
        <Tools />
        <Tokyo />
        <Pricing />
        <Manifesto />
        <Services />
        <SmallOnPurpose />
        <About />
        <Faq />
        <Contact />
      </main>
    </div>
  );
}
