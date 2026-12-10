import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import {
  business,
  whatsappLink,
  productImages,
  aboutImage,
  processSteps,
} from "../data/business";
import { Minus, Plus } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  type: string;
  size_inches: number;
  quality: string;
  microwave_safe: boolean;
  pack_quantity: number;
  pack_price: number;
  per_piece_price: number;
  min_order_quantity: number;
};
import { Reveal } from "./Layout";

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="hero-eyebrow">
          Areca Leaf Plates &amp; Bowls · Konaseema, Andhra Pradesh
        </span>
        <h1>
          Eco-friendly plates,
          <br />
          straight from nature
        </h1>
        <p className="hero-tagline">{business.tagline}</p>
        <p>
          {business.name} turns fallen areca leaves into sturdy, microwave-safe
          plates and bowls — 100% biodegradable, with no plastic and no trees
          cut. Retail packs and bulk orders available. We deliver across Andhra
          Pradesh and Telangana.
        </p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">
            View Products
          </a>
          <a
            className="btn btn-whatsapp"
            href={whatsappLink(
              business.whatsapp[0],
              "Hello Tagore Plates, I would like to enquire about your areca leaf plates."
            )}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Enquiry
          </a>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section-alt">
      <div className="container about-grid">
        <Reveal>
          <div className="about-image">
            <img src={aboutImage} alt="Areca palms in Konaseema" loading="lazy" />
          </div>
        </Reveal>
        <Reveal>
          <div className="about-text">
            <span className="eyebrow-inline">About Us</span>
            <h2>Why we make leaf plates</h2>
            <p>{business.story}</p>
            <div className="about-facts">
              <div className="fact">
                <strong>{business.experience}</strong>
                <span>of manufacturing experience</span>
              </div>
              <div className="fact">
                <strong>100%</strong>
                <span>biodegradable products</span>
              </div>
              <div className="fact">
                <strong>Konaseema</strong>
                <span>made in Andhra Pradesh</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Process</span>
          <h2>From fallen leaf to finished plate</h2>
          <p>
            Every Tagore plate follows the same careful ten-step journey —
            naturally cleaned with neem oil and rock salt, dried in the sun,
            and heat-pressed into shape.
          </p>
        </div>
        <div className="timeline">
          {processSteps.map((step, i) => (
            <Reveal key={step.title} className="timeline-item">
              <div className="timeline-marker">{i + 1}</div>
              <div className="timeline-card">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .order("sort_order")
      .then(({ data, error }) => {
        if (error || !data) setError(true);
        else setProducts(data as Product[]);
      });
  }, []);

  return (
    <section id="products" className="section-alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Product Catalogue</span>
          <h2>Plates &amp; bowls for every occasion</h2>
          <p>
            All our products are microwave safe. Prices below are per pack;
            every size has a minimum order quantity. We deliver across Andhra
            Pradesh and Telangana.
          </p>
        </div>

        {error && (
          <p className="catalogue-error">
            We couldn't load the catalogue right now. Please try again later or
            message us directly on WhatsApp.
          </p>
        )}

        <div className="product-grid">
          {products.map((p) => {
            const qty = quantities[p.id] ?? 1;
            const setQty = (next: number) =>
              setQuantities((current) => ({ ...current, [p.id]: Math.max(1, next) }));
            const itemType = p.type === "Bowl" ? "Bowl" : "Dinner plates";
            const qualityLabel = p.quality === "More quality" ? " [more quality]" : "";

            return (
              <article key={p.id} className="product-card">
                <div className="product-media">
                  <img
                    src={p.type === "Bowl" ? productImages.bowl : productImages.plate}
                    alt={`${p.name} ${p.size_inches}inch`}
                    loading="lazy"
                  />
                </div>
                <div className="product-body">
                  <h3 className="product-name">{itemType}, microwave safe</h3>
                  <p className="product-quality">Product Name: {p.name}</p>
                  <p className="product-quality">
                    Available Sizes: {p.size_inches}inch{qualityLabel}
                  </p>
                  <p className="product-moq">
                    Minimum Order Quantity: {p.min_order_quantity}
                  </p>
                  <div className="product-pricing">
                    <strong>Price: ₹{p.pack_price}</strong>
                    <span>[per plate ₹{p.per_piece_price}]</span>
                  </div>
                  <div className="qty-row">
                    <span>Quantity (packs)</span>
                    <div className="qty-control">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(qty - 1)}
                        disabled={qty <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="qty-value">{qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty(qty + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <a
                    className="btn btn-whatsapp product-cta"
                    href={whatsappLink(
                      business.whatsapp[0],
                      `Hello Tagore Plates, I would like to enquire about ${p.name}, ${p.size_inches}inch${qualityLabel} — ${qty} pack${qty > 1 ? "s" : ""}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Benefits() {
  const benefits = [
    {
      title: "100% Biodegradable",
      text: "Our plates return to the soil naturally within weeks, leaving nothing behind.",
    },
    {
      title: "No Trees Cut",
      text: "We only use fallen areca leaves — no tree is harmed and no land is cleared.",
    },
    {
      title: "Plastic-Free Alternative",
      text: "Every plate you choose keeps one more plastic plate out of a landfill.",
    },
    {
      title: "Microwave Safe",
      text: "Strong enough for hot, oily meals — and safe to reheat food in the microwave.",
    },
    {
      title: "Naturally Cleaned",
      text: "Leaves are washed with neem oil and rock salt, then sun-dried — no harsh chemicals.",
    },
    {
      title: "Perfect for Events",
      text: "Weddings, functions, picnics and food stalls — sturdy on the table, gentle on the earth.",
    },
  ];

  return (
    <section id="benefits">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Environmental Benefits</span>
          <h2>Good for your food, better for the planet</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((b) => (
            <Reveal key={b.title} className="benefit-card">
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
