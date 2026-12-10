import LogoMarquee from "@/components/logo-marquee";
import { tools } from "@/content/site";

// Icons are from Simple Icons, saved in public/logos. Check each brand's
// logo rules before launch.
export default function Tools() {
  return (
    <section className="border-t border-line bg-ink text-white">
      <div className="border-y border-line">
        <LogoMarquee items={tools} />
      </div>
    </section>
  );
}
