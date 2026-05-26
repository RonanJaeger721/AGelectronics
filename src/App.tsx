/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Product, InquiryItem } from "./types";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import ProductShowcase from "./components/ProductShowcase";
import WhyChooseUs from "./components/WhyChooseUs";
import ProductSlider from "./components/ProductSlider";
import Industries from "./components/Industries";
import StatsSection from "./components/StatsSection";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import ContactSection from "./components/ContactSection";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import InquiryBasket from "./components/InquiryBasket";
import QuoteFormModal from "./components/QuoteFormModal";

export default function App() {
  const [basket, setBasket] = useState<InquiryItem[]>([]);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Add a product or package to the custom Inquiry Basket
  const handleAddToBasket = (prod: Product) => {
    setBasket((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === prod.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }
      return [...prev, { product: prod, quantity: 1 }];
    });
  };

  // Adjust item quantities inside the checkout drawer
  const handleUpdateCount = (productId: string, delta: number) => {
    setBasket((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Explicitly remove an item from the basket
  const handleRemoveItem = (productId: string) => {
    setBasket((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Clear all selections
  const handleClearBasket = () => {
    setBasket([]);
  };

  // Scroll to Showcase in a structured container position
  const handleSelectCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    const element = document.getElementById("products");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleShopClick = () => {
    handleSelectCategory("All");
  };

  const handleWhatsAppClick = () => {
    const textGreeting = encodeURIComponent(
      "Hi AG Electronics Sales Dpt GT Gadget Plus! I visited your website and would like to consult with an security technician. Can you please assist me? Thanks!"
    );
    window.open(`https://wa.me/263777360972?text=${textGreeting}`, "_blank");
  };

  // Calculate high-conversion badge counts
  const totalBasketItemCount = basket.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="relative min-h-screen bg-slate-50 selection:bg-brand-red selection:text-white">
      {/* Structural Headers and Layout */}
      <Header
        basketCount={totalBasketItemCount}
        onOpenBasket={() => setIsBasketOpen(true)}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
      />

      <main className="relative">
        {/* Core Sections */}
        <Hero
          onShopClick={handleShopClick}
          onWhatsAppClick={handleWhatsAppClick}
        />
        
        <About />
        
        <Services onSelectCategory={handleSelectCategory} />
        
        {/* Statistics highlights bar */}
        <StatsSection />

        <ProductShowcase
          onAddToBasket={handleAddToBasket}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <ProductSlider onAddToBasket={handleAddToBasket} />

        <WhyChooseUs />

        <Industries />

        <Testimonials />

        <FAQ />

        <ContactSection />
      </main>

      {/* Footer & CTA overlay combo */}
      <Footer onOpenQuoteModal={() => setIsQuoteModalOpen(true)} />

      {/* Floating high-converting sticky triggers */}
      <FloatingWhatsApp />

      {/* Slider Slide-out Quote Basket Drawer */}
      <InquiryBasket
        isOpen={isBasketOpen}
        onClose={() => setIsBasketOpen(false)}
        items={basket}
        onUpdateCount={handleUpdateCount}
        onRemoveItem={handleRemoveItem}
        onClear={handleClearBasket}
      />

      {/* Interactive Price Calculator Quote Proposal Dialog */}
      <QuoteFormModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </div>
  );
}
