import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { EnquiryButton } from "@/components/Enquiry";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function Contact() {
  const items = [
    { label: "Call", value: site.phoneDisplay, href: `tel:${site.phoneTel}` },
    { label: "WhatsApp", value: site.phoneDisplay, href: whatsappUrl(), ext: true },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Web", value: site.website, href: `https://${site.website}`, ext: true },
    ...site.socials.map((s) => ({ label: s.label, value: s.handle, href: s.href, ext: true })),
  ];
  return (
    <>
      <PageHero
        eyebrow="Defence · Clifton · Karachi"
        title={<>Talk to <span className="accent">a human.</span></>}
        lead="No forms, no pressure, just reach out directly whenever it suits you."
      />
      <section className="section pt-0">
        <div className="container contact-grid">
          {items.map((it) => (
            <a key={it.label} className="card contact-card reveal" href={it.href} {...(it.ext ? { target: "_blank", rel: "noopener" } : {})}>
              <p className="eyebrow">{it.label}</p>
              <p className="contact-value">{it.value}</p>
              <span className="arrow" aria-hidden>↗</span>
            </a>
          ))}
        </div>
        <div className="container center mt-l">
          <p className="muted reveal">Prefer to share details first?</p>
          <EnquiryButton className="btn btn-primary reveal" />
        </div>
      </section>
      <section className="section pt-0">
        <div className="container">
          <div className="map-embed reveal">
            <iframe title="DHA & Clifton, Karachi" src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
