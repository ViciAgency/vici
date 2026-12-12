import ContactForm from "@/components/contact-form";
import FooterWordmark from "@/components/footer-wordmark";
import { contact } from "@/content/site";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-white">
      <div className="wrap pt-[clamp(80px,9vw,140px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-12">
          <div>
            <h2 className="mt-0 mb-6 text-[length:clamp(56px,8vw,140px)] leading-[0.88] font-semibold tracking-[-0.065em]">
              Let&apos;s&nbsp;talk.
            </h2>
            <p className="mt-0 mb-8 max-w-[420px] text-lg leading-normal text-soft">
              Tell us about your business, or send us your store link for a free store check.
              We&apos;ll get back to you with ideas and an honest&nbsp;price.
            </p>
            <div className="mb-7 inline-flex items-center gap-2.5 border border-line-2 px-3.5 py-2 text-sm text-soft">
              <span className="pulse-dot h-2 w-2 rounded-full bg-amber" />
              {contact.booking}
            </div>
            <br />
            <a
              href={`mailto:${contact.email}`}
              className="link-underline border-b border-white pb-1 text-[length:clamp(22px,2.2vw,32px)] font-medium tracking-[-0.03em]"
            >
              {contact.email}
            </a>
            <div className="mt-8 flex flex-col gap-2.5 text-base text-soft">
              <span>
                <span className="meta mr-3 text-dim-2">Phone (EN)</span>
                <a
                  className="link-underline border-b border-dim-1"
                  href={`tel:${contact.phone.replaceAll(" ", "")}`}
                >
                  {contact.phone}
                </a>
              </span>
              <span>
                <span className="meta mr-3 text-dim-2">WhatsApp</span>
                <a className="link-underline border-b border-dim-1" href={contact.whatsapp}>
                  Message us
                </a>
              </span>
            </div>
          </div>
          <ContactForm />
        </div>

        <div className="mt-[clamp(80px,9vw,140px)] flex flex-wrap justify-between gap-4 border-t border-line-2 py-5">
          <span className="meta text-dim-4">© 2026 Vici — Tokyo</span>
          <div className="flex gap-5 text-sm text-soft">
            <span>{contact.domain}</span>
            <span>EN · 日本語 soon</span>
          </div>
        </div>
      </div>
      <FooterWordmark />
    </section>
  );
}
