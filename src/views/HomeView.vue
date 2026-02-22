<script setup>
import { onMounted, onUnmounted } from "vue";
import { useProductStore } from "@/stores/productStore";
import CarouselBanner from "@/components/CarouselBanner.vue";
import ProductCard from "@/components/ProductCard.vue";

const productStore = useProductStore();
onMounted(() => {
    console.log("[HomeView] Mounted");
    productStore.fetchProducts();
});
onUnmounted(() => {
    console.log("[HomeView] Unmounted");
});
</script>
<template>
    <main class="space-y-12">
        <CarouselBanner />
        <section class="space-y-6" id="products">
            <div>
                <h2 class="text-3xl font-bold">Featured Products</h2>
                <p class="text-base-content/60">Check out our amazing collection</p>
            </div>
            <div v-if="productStore.loadingFetch" class="flex justify-center">
                <span class="loading loading-spinner loading-lg"></span>
            </div>
            <div v-else-if="productStore.error" role="alert" class="alert alert-error">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none"
                    viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 9v2m0 4v2m0 4v2m8-6a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                    <h3 class="font-bold">Error</h3>
                    <div class="text-sm">
                        Failed to load products: {{ productStore.error }}
                    </div>
                </div>
            </div>
            <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <ProductCard v-for="product in productStore.products" :key="product.id" :product="product"
                    action-label="View Details" />
            </div>
        </section>
    </main>
</template>
