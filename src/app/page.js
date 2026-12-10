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

export default function Home() {
  return (
    // overflow: clip (not hidden) stops the sideways-moving strips from causing
    // horizontal scroll, without breaking position: sticky inside the page.
    <div className="w-full overflow-clip bg-ink font-sans text-ink">
      <Header />
      <main>
        {/* TEMPORARY: five hero layouts to compare (1–2 kept, 3–5 new). */}
        {[1, 2, 3, 4, 5].map((o) => (
          <Hero key={o} option={o} />
        ))}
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
