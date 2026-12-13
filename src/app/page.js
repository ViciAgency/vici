import Contact from "@/components/sections/contact";
import Conversation from "@/components/sections/conversation";
import Faq from "@/components/sections/faq";
import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import Manifesto from "@/components/sections/manifesto";
import Pricing from "@/components/sections/pricing";
import Services from "@/components/sections/services";
import { About, SmallOnPurpose } from "@/components/sections/studio";
import Tokyo from "@/components/sections/tokyo";
import Tools from "@/components/sections/tools";
import StructuredData from "@/components/structured-data";

export default function Home() {
  return (
    // overflow: clip (not hidden) stops the sideways-moving strips from causing
    // horizontal scroll, without breaking position: sticky inside the page.
    <div className="w-full overflow-clip bg-ink font-sans text-ink">
      <StructuredData />
      <Header />
      <main>
        <Hero />
        <Tools />
        <Tokyo />
        <Pricing />
        <Manifesto />
        <Services />
        <Conversation />
        <SmallOnPurpose />
        <About />
        <Faq />
        <Contact />
      </main>
    </div>
  );
}
