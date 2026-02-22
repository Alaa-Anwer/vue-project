<script setup>
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
    console.log("[AboutView] Mounted");
});

onUnmounted(() => {
    console.log("[AboutView] Unmounted");
});
</script>

<template>
    <main class="space-y-6">
        <div class="space-y-4">
            <h1 class="text-4xl font-bold">About Us</h1>
            <p class="text-lg text-base-content/70">
                ShopDash is your trusted online store for quality products.
            </p>
        </div>

        <div class="rounded-box bg-base-100 p-8 shadow">
            <h2 class="mb-4 text-2xl font-bold">Who We Are</h2>
            <p class="text-base-content/80">
                We provide high-quality products at great prices. Our mission is to make shopping easy and enjoyable for
                everyone.
            </p>
        </div>

        <div class="rounded-box bg-base-100 p-8 shadow">
            <h2 class="mb-4 text-2xl font-bold">Why Choose Us</h2>
            <ul class="space-y-2 text-base-content/80">
                <li>✓ Quality products</li>
                <li>✓ Fast shipping</li>
                <li>✓ Great prices</li>
                <li>✓ Excellent support</li>
            </ul>
        </div>
    </main>
</template>
