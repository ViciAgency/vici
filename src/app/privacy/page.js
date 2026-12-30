import Link from "next/link";
import FooterBar from "@/components/footer-bar";
import FooterWordmark from "@/components/footer-wordmark";
import Header from "@/components/sections/header";
import { contact } from "@/content/site";
import { linkPreview } from "@/lib/link-preview";

const title = "Privacy policy — Vici";
const description = "What personal information Vici collects on viciagency.jp, why, who it goes to, and how to ask us to see or delete it.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  ...linkPreview({ title, description, path: "/privacy" }),
};

// Change this date whenever the policy changes.
const updated = { iso: "2026-12-30", label: "30 December 2026" };

const email = (
  <a href={`mailto:${contact.email}`} className="link-underline border-b border-dim-1 text-white">
    {contact.email}
  </a>
);

const External = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="link-underline border-b border-dim-1 text-white"
  >
    {children}
  </a>
);

const H2 = ({ children }) => (
  <h2 className="mt-14 mb-4 text-[length:clamp(26px,2.6vw,36px)] leading-tight font-medium tracking-[-0.03em]">
    {children}
  </h2>
);
const P = ({ children }) => <p className="my-5 text-lg leading-[1.7] text-soft-2">{children}</p>;
const List = ({ children }) => <ul className="my-5 list-disc pl-6 text-lg leading-[1.7] text-soft-2">{children}</ul>;
const Item = ({ children }) => <li className="my-1.5 pl-1">{children}</li>;

export default function PrivacyPage() {
  return (
    <div className="w-full overflow-clip bg-ink font-sans text-white">
      <Header />
      <main className="wrap pt-[clamp(48px,6vw,96px)]">
        <div className="mx-auto max-w-[720px]">
          <h1 className="mt-0 mb-6 text-[length:clamp(36px,4.6vw,64px)] leading-[1.02] font-medium tracking-[-0.045em]">
            Privacy policy
          </h1>
          <p className="meta m-0">
            Last updated <time dateTime={updated.iso}>{updated.label}</time>
          </p>

          <P>
            This page explains what personal information we collect on viciagency.jp, why we collect it, who
            it goes to, and how you can ask us to see, change or delete it. We follow Japan&apos;s Act on the
            Protection of Personal Information (APPI).
          </P>

          <H2>Who we are</H2>
          <P>
            Vici is a web agency in Tokyo, run by its founder, Bruno Silva, who is responsible for your
            personal information. We&apos;ll give you our address if you ask for it at {email}.
          </P>

          <H2>What we collect</H2>
          <List>
            <Item>
              <strong className="font-medium text-white">What you send us.</strong> When you use the contact
              form, we get your name, your email, your phone number and website (if you add them), your message
              and how you&apos;d like us to reply. The same goes for anything you send us by email, phone or
              WhatsApp.
            </Item>
            <Item>
              <strong className="font-medium text-white">How you use the site.</strong> We use Google Analytics
              to see which pages people visit, how they found us, and what device, browser and rough location
              (city or country) they use. It works with cookies. It doesn&apos;t tell us who you are.
            </Item>
            <Item>
              <strong className="font-medium text-white">Technical logs.</strong> Our hosting provider records
              basic details of each visit, such as your IP address and browser, to keep the site running and
              secure.
            </Item>
          </List>

          <H2>Why we use it</H2>
          <List>
            <Item>To reply to your message, and to prepare quotes and do the work you ask us for.</Item>
            <Item>To see how the site is used, so we can improve it.</Item>
            <Item>To keep the site secure and working.</Item>
          </List>
          <P>We don&apos;t sell your information, and we don&apos;t use it for anything else without asking you.</P>

          <H2>Who it goes to</H2>
          <P>
            We use a few services to run the site and our inbox. They handle your information for us, only for
            the purposes above:
          </P>
          <List>
            <Item>Resend sends the contact form to our inbox and sends you the confirmation email.</Item>
            <Item>Cloudflare checks that messages from the contact form aren&apos;t sent by bots.</Item>
            <Item>Microsoft 365 holds our email.</Item>
            <Item>Typeform collects your answers if you fill in our project questions.</Item>
            <Item>Google runs Google Analytics and Google Tag Manager.</Item>
            <Item>Vercel hosts the website.</Item>
            <Item>If you message us on WhatsApp, the message goes through WhatsApp, run by Meta.</Item>
          </List>
          <P>
            Most of these companies are based in the United States, and Typeform is based in Spain, so your
            information may be stored or processed outside Japan. We only share it with someone else if
            you agree, or if the law requires it.
          </P>

          <H2>Cookies and Google Analytics</H2>
          <P>
            Google Analytics sets cookies in your browser. You can block or delete cookies in your browser
            settings, or turn off Google Analytics on every site with Google&apos;s{" "}
            <External href="https://tools.google.com/dlpage/gaoptout">opt-out browser add-on</External>. To learn
            how Google uses this information, see{" "}
            <External href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from sites that use its services
            </External>
            .
          </P>

          <H2>How long we keep it</H2>
          <P>
            We keep messages for as long as we need them to deal with your request and any work that follows.
            Google Analytics keeps usage data for the period set in our account, at most 14 months.
          </P>

          <H2>How we protect it</H2>
          <P>
            Only our team can see your information, and the site uses HTTPS, so what you send is encrypted on
            the way to us.
          </P>

          <H2>Your rights</H2>
          <P>
            You can ask us what information we hold about you, and ask us to correct it, delete it or stop using
            it. Email us at {email}. We may need to confirm it&apos;s you before we act, and we&apos;ll reply
            as soon as we can.
          </P>

          <H2>Changes to this policy</H2>
          <P>
            If we change this policy, we&apos;ll update this page and the date at the top.
          </P>

          <P>
            Questions? Email {email}, or{" "}
            <Link href="/#contact" className="link-underline border-b border-dim-1 text-white">
              send us a message
            </Link>
            .
          </P>
        </div>
      </main>
      <section className="bg-ink">
        <div className="wrap">
          <FooterBar className="mt-[clamp(80px,9vw,140px)]" />
        </div>
        <FooterWordmark />
      </section>
    </div>
  );
}
