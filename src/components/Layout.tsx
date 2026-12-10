import { useEffect, useRef, useState, type ReactNode } from "react";
import { Phone, Mail, MapPin, Clock, Menu, X } from "lucide-react";
import { business } from "../data/business";

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Products", href: "#products" },
  { label: "Benefits", href: "#benefits" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`navbar ${scrolled || open ? "navbar-solid" : ""}`}
    >
      <div className="container navbar-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/logo.jpeg" alt="Tagore Plates logo" />
          <span className="brand-name">Tagore Plates</span>
        </a>
        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            className="btn btn-whatsapp nav-cta"
            href={`https://wa.me/91${business.whatsapp[0]}?text=${encodeURIComponent(
              "Hello Tagore Plates, I would like to enquire about your areca leaf plates."
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Enquiry
          </a>
        </nav>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-wa"
      href={`https://wa.me/91${business.whatsapp[0]}?text=${encodeURIComponent(
        "Hello Tagore Plates, I would like to enquire about your areca leaf plates."
      )}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>Tagore Plates</h4>
          <p>
            {business.tagline}. Biodegradable areca leaf plates and bowls, made
            in Konaseema, Andhra Pradesh. We deliver across Andhra Pradesh and
            Telangana.
          </p>
        </div>
        <div>
          <h4>Contact</h4>
          <p>
            <Phone size={15} /> {business.phones.join(", ")}
          </p>
          <p>
            <Mail size={15} /> {business.email}
          </p>
          <p>
            <MapPin size={15} /> {business.address}
          </p>
        </div>
        <div>
          <h4>Hours</h4>
          <p>
            <Clock size={15} /> Mon – Sat: 9:00 AM – 6:00 PM
          </p>
          <p>Sunday: Closed</p>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Tagore Plates. All rights reserved.
      </div>
    </footer>
  );
}
