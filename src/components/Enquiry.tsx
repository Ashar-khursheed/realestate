"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { areas, site, whatsappUrl } from "@/lib/site";
import { setScrollLocked } from "./SmoothScroll";

type Ctx = { open: (area?: string) => void };
const EnquiryContext = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [area, setArea] = useState("");

  const open = useCallback((a?: string) => {
    setArea(a ?? "");
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setScrollLocked(true);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      setScrollLocked(false);
    };
  }, [isOpen]);

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      {isOpen && <EnquiryModal initialArea={area} onClose={() => setOpen(false)} />}
    </EnquiryContext.Provider>
  );
}

function EnquiryModal({ initialArea, onClose }: { initialArea: string; onClose: () => void }) {
  const [form, setForm] = useState({
    name: "",
    intent: "Buy",
    type: "Plot",
    area: initialArea,
    budget: "",
    note: "",
  });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Assalam o Alaikum ${site.fullName},`,
      `Name: ${form.name || "-"}`,
      `I want to: ${form.intent}`,
      `Property type: ${form.type}`,
      `Area: ${form.area || "Any"}`,
      form.budget && `Budget: ${form.budget}`,
      form.note && `Details: ${form.note}`,
    ].filter(Boolean);
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener");
    onClose();
  };

  return (
    <div className="modal-backdrop" data-lenis-prevent onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="enq-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <p className="eyebrow">Enquiry</p>
        <h2 id="enq-title">Tell us what you&apos;re looking for.</h2>
        <p className="muted">Your enquiry opens directly in WhatsApp — no forms stored, no spam.</p>
        <form onSubmit={submit} className="enq-form">
          <label>
            Your name
            <input value={form.name} onChange={set("name")} placeholder="Full name" required />
          </label>
          <div className="row2">
            <label>
              I want to
              <select value={form.intent} onChange={set("intent")}>
                {["Buy", "Sell", "Rent", "Rent out", "Invest"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>
              Property type
              <select value={form.type} onChange={set("type")}>
                {["Plot", "Bungalow", "Apartment", "Commercial", "Other"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          </div>
          <div className="row2">
            <label>
              Area
              <select value={form.area} onChange={set("area")}>
                <option value="">Any</option>
                {areas.map((a) => <option key={a.name}>{a.name}</option>)}
              </select>
            </label>
            <label>
              Budget
              <input value={form.budget} onChange={set("budget")} placeholder="e.g. 5 crore" />
            </label>
          </div>
          <label>
            Anything else
            <textarea rows={3} value={form.note} onChange={set("note")} placeholder="Size, phase, timeline…" />
          </label>
          <button className="btn btn-primary" type="submit">Send on WhatsApp <span aria-hidden>→</span></button>
        </form>
      </div>
    </div>
  );
}

export function EnquiryButton({ className = "btn btn-primary", area, children }: { className?: string; area?: string; children?: React.ReactNode }) {
  const { open } = useEnquiry();
  return (
    <button type="button" className={className} onClick={() => open(area)}>
      {children ?? <>Make an enquiry <span aria-hidden>→</span></>}
    </button>
  );
}
