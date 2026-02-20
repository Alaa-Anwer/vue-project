<script setup>
import AppHeader from "./components/AppHeader.vue";
import ProductHeroSection from "./components/ProductHeroSection.vue";
import RelatedProducts from "./components/RelatedProducts.vue";
import AppFooter from "./components/AppFooter.vue";

const brandName = "ShopDash";
const navLinks = [
  { id: 1, label: "Home", href: "#" },
  { id: 2, label: "Products", href: "#" },
  { id: 3, label: "Deals", href: "#" },
  { id: 4, label: "Contact", href: "#" },
];

const products = [
  {
    id: 101,
    title: "Orbit Wireless Headphones",
    description:
      "Comfort-focused wireless headphones with clear mids, punchy bass, and 30-hour battery life.",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Black wireless headphones on a white background",
    tags: ["audio", "wireless", "best-seller"],
    stock: 12,
  },
  {
    id: 102,
    title: "Pulse Smartwatch",
    description:
      "Track heart rate, sleep, and daily activity with a bright display and water-resistant build.",
    price: 89.5,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Smartwatch close-up on a soft background",
    tags: ["wearables", "fitness", "new"],
    stock: 5,
  },
  {
    id: 103,
    title: "Aero Mechanical Keyboard",
    description:
      "Low-profile mechanical keyboard with hot-swappable switches and subtle RGB backlight.",
    price: 149.0,
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Mechanical keyboard on a desk",
    tags: ["accessories", "keyboard", "gaming"],
    stock: 0,
  },
  {
    id: 104,
    title: "Nova 4K Webcam",
    description:
      "Ultra-clear 4K webcam with dual microphones and auto-light correction for meetings.",
    price: 109.0,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Webcam mounted on top of a monitor",
    tags: ["video", "work", "creator"],
    stock: 18,
  },
];

const featuredProduct = products[0];
const relatedProducts = products.slice(1);
const buyNowLabel = "Buy Now";
const relatedTitle = "Related Products";
const relatedActionLabel = "View Product";
const footerBrand = "ShopDash";
const footerLinks = [
  { id: 1, label: "Privacy", href: "#" },
  { id: 2, label: "Terms", href: "#" },
  { id: 3, label: "Support", href: "#" },
];
const footerText = "Sample footer using DaisyUI";
</script>

<template>
  <div class="min-h-screen bg-base-200">
    <div
      class="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-4 py-6 md:px-8"
    >
      <AppHeader :brand="brandName" :links="navLinks" />

      <main class="space-y-8">
        <ProductHeroSection
          :product="featuredProduct"
          :cta-label="buyNowLabel"
        />

        <RelatedProducts
          :title="relatedTitle"
          :products="relatedProducts"
          :action-label="relatedActionLabel"
        />
      </main>

      <AppFooter :brand="footerBrand" :links="footerLinks" :text="footerText" />
    </div>
  </div>
</template>
