<script setup>
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
    console.log("[CarouselBanner] Mounted");
});

onUnmounted(() => {
    console.log("[CarouselBanner] Unmounted");
});
</script>

<template>
    <section class="rounded-box bg-linear-to-r from-primary to-secondary p-12 text-white shadow-lg">
        <div class="mx-auto max-w-2xl space-y-4 text-center">
            <h1 class="text-4xl font-bold md:text-5xl">Welcome to ShopDash</h1>
            <p class="text-lg opacity-90">
                Discover amazing products with the best prices and quality
            </p>
            <a href="#products">
                <button type="button"
                    class="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-primary">
                    Shop Now
                </button>
            </a>
        </div>
    </section>
</template>
