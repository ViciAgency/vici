import { contact } from "@/content/site";

// The thin row above the big VICI wordmark, on every page.
export default function FooterBar({ className = "" }) {
  return (
    <div className={`flex flex-wrap justify-between gap-4 border-t border-line-2 py-5 ${className}`}>
      <span className="meta text-dim-4">© 2026 Vici — Tokyo</span>
      <div className="flex gap-5 text-sm text-soft">
        <a className="link-underline" href={contact.linkedin}>
          LinkedIn
        </a>
        <span>{contact.domain}</span>
        <span>EN · 日本語 soon</span>
      </div>
    </div>
  );
}
