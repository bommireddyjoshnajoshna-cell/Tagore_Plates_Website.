import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import { Navbar, Footer, FloatingWhatsApp } from "./components/Layout";
import { Hero, About, Process, Products, Benefits } from "./components/Sections";
import { Gallery, Contact } from "./components/GalleryContact";
import type { Product } from "./components/Sections";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .order("sort_order")
      .then(({ data }) => {
        if (data) setProducts(data as Product[]);
      });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Process />
        <Products />
        <Benefits />
        <Gallery />
        <Contact products={products} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
