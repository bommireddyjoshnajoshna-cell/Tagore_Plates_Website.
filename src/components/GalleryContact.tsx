import { useState } from "react";
import { business, galleryImages, whatsappLink } from "../data/business";
import { supabase } from "../supabaseClient";
import { Reveal } from "./Layout";
import type { Product } from "./Sections";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Gallery</span>
          <h2>Our leaves, our products, our land</h2>
          <p>
            Click any photo to view it larger.
          </p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <button
              key={img.src}
              className="gallery-item"
              onClick={() => setActive(i)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <img
            src={galleryImages[active].src}
            alt={galleryImages[active].alt}
          />
          <button className="lightbox-close" aria-label="Close">
            &times;
          </button>
        </div>
      )}
    </section>
  );
}

export function Contact({ products }: { products: Product[] }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    product_interest: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const { error } = await supabase.from("enquiries").insert([form]);
    if (error) {
      setStatus("error");
      return;
    }
    setStatus("sent");
    setForm({ name: "", phone: "", email: "", product_interest: "", message: "" });
  };

  return (
    <section id="contact">
      <div className="container contact-grid">
        <Reveal>
          <div className="contact-info">
            <span className="eyebrow">Contact</span>
            <h2>Let's talk plates</h2>
            <p>
              Call, WhatsApp, or send us a message — we're happy to help with
              retail packs or bulk orders. We deliver across Andhra Pradesh and
              Telangana.
            </p>
            <ul className="contact-list">
              {business.phones.map((ph) => (
                <li key={ph}>
                  <strong>Phone / WhatsApp:</strong>{" "}
                  <a href={whatsappLink(ph, "Hello Tagore Plates!")} target="_blank" rel="noreferrer">
                    +91 {ph}
                  </a>
                  {ph === "9491792024" && (
                    <span className="contact-note">Catalogue checking only</span>
                  )}
                </li>
              ))}
              <li>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li>
                <strong>Address:</strong> {business.address}
              </li>
            </ul>
            <div className="hours">
              <h3>Business Hours</h3>
              <ul>
                {business.hours.map((h) => (
                  <li key={h.day}>
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send an enquiry</h3>
            <label>
              Your Name *
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Phone *
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} />
            </label>
            <label>
              Product Interest
              <select name="product_interest" value={form.product_interest} onChange={handleChange}>
                <option value="">Select a product (optional)</option>
                {products.map((p) => (
                  <option key={p.id} value={`${p.name} ${p.size_inches}inch`}>
                    {p.type === "Bowl" ? "Bowl" : "Dinner plates"}, microwave safe — {p.name} — {p.size_inches}inch
                  </option>
                ))}
              </select>
            </label>
            <label>
              Message *
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>
            <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send Enquiry"}
            </button>
            {status === "sent" && (
              <p className="form-success">
                Thank you! Your enquiry has been received — we'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="form-error">
                Something went wrong. Please try again, or message us on WhatsApp.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
