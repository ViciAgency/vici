import Process from "@/components/process";
import Contact from "@/components/sections/contact";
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
    // overflow: clip (not hidden) so the pinned "How it works" section can still stick.
    <div className="w-full overflow-clip bg-ink font-sans text-ink">
      <Header />
      <main>
        <Hero />
        <Tools />
        <Tokyo />
        <Pricing />
        <Manifesto />
        <Services />
        <Process />
        <SmallOnPurpose />
        <About />
        <Contact />
      </main>
    </div>
  );
}
