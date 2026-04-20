import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/milkkart/Navbar";
import { Hero } from "@/components/milkkart/Hero";
import { Promise as MilkPromise } from "@/components/milkkart/Promise";
import { WalletPerk } from "@/components/milkkart/WalletPerk";
import { ProductGrid } from "@/components/milkkart/ProductGrid";
import { FarmerSection } from "@/components/milkkart/FarmerSection";
import { Testimonials } from "@/components/milkkart/Testimonials";
import { Footer } from "@/components/milkkart/Footer";
import { CheckoutModal } from "@/components/milkkart/CheckoutModal";
import { FloatingWhatsApp } from "@/components/milkkart/FloatingWhatsApp";
import { MobileCTABar } from "@/components/milkkart/MobileCTABar";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Milkkart — Tested Pure. Delivered Fresh. Farm Milk Before 7 AM" },
      {
        name: "description",
        content:
          "100% lactometer-tested pure milk delivered cold-chain to your doorstep before 7 AM. Subscribe monthly and get 10 free uple for your daily puja. Try 500ml at ₹1.",
      },
      { property: "og:title", content: "Milkkart — Tested Pure. Delivered Fresh." },
      {
        property: "og:description",
        content: "Farm-direct milk, lactometer-tested, delivered before 7 AM. Try 500ml for ₹1.",
      },
    ],
  }),
  component: Index,
});

const WHATSAPP_URL =
  "https://wa.me/919999999999?text=Hi%20Milkkart!%20I%27d%20like%20to%20order%20fresh%20milk.";

function Index() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const openWhatsApp = () => window.open(WHATSAPP_URL, "_blank");
  const openTrial = () => setCheckoutOpen(true);
  const handleAdd = (name: string) =>
    toast.success(`${name} added to your wallet cart`, {
      description: "Continue on WhatsApp to confirm your daily plan.",
    });

  return (
    <div className="min-h-screen bg-background">
      <Navbar onWhatsApp={openWhatsApp} />
      <main>
        <Hero onTrial={openTrial} onWhatsApp={openWhatsApp} />
        <MilkPromise />
        <ProductGrid onAdd={handleAdd} />
        <WalletPerk onTrial={openTrial} />
        <FarmerSection onJoin={openWhatsApp} />
        <Testimonials />
      </main>
      <Footer onWhatsApp={openWhatsApp} />
      <FloatingWhatsApp onClick={openWhatsApp} />
      <MobileCTABar onTrial={openTrial} onWhatsApp={openWhatsApp} />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}
