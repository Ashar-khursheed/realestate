import { site } from "@/lib/site";

export default function Logo() {
  return (
    <span className="logo">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden>
        <rect x="1" y="1" width="38" height="38" rx="10" fill="#0f1a2b" stroke="#f5c518" strokeWidth="2" />
        <path d="M20 8l3.4 7.6 8.2.8-6.2 5.5 1.8 8.1L20 25.8 12.8 30l1.8-8.1-6.2-5.5 8.2-.8z" fill="#f5c518" />
      </svg>
      <span className="logo-text">
        <strong>{site.name}</strong>
        <small>{site.tagline}</small>
      </span>
    </span>
  );
}
