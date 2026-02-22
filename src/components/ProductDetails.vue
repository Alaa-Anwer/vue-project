<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { useProductStore } from "@/stores/productStore";

const props = defineProps({
    product: {
        type: Object,
        required: true,
    },
});

const cartStore = useCartStore();
const productStore = useProductStore();


const currentProduct = computed(() => {
    return productStore.getProductById(props.product.id) || props.product;
});

const formattedPrice = computed(() =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(currentProduct.value.price),
);

const discountPercentage = computed(() =>
    currentProduct.value.discount
        ? Math.round(
            (currentProduct.value.discount / (currentProduct.value.price + currentProduct.value.discount)) *
            100,
        )
        : 0,
);

const discountedPrice = computed(
    () => currentProduct.value.price - currentProduct.value.discount,
);

const formattedDiscountedPrice = computed(() =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(discountedPrice.value),
);

const handleAddToCart = async () => {

    try {
        const result = await cartStore.addToCart(currentProduct.value);
        if (result.success) {
            console.log("✅", result.message);

        } else {
            console.warn("⚠️", result.error);
        }
    } catch (err) {
        console.error("❌ Error adding to cart:", err);
    }
};

onMounted(() => {
    console.log(`[ProductDetails] Mounted - ${props.product.name}`);
});

onUnmounted(() => {
    console.log(`[ProductDetails] Unmounted - ${props.product.name}`);
});
</script>

<template>
    <article class="rounded-box bg-base-100 p-8 shadow-lg">
        <div class="grid gap-8 md:grid-cols-2">
            <!-- Image Section -->
            <figure class="overflow-hidden rounded-lg bg-base-200">
                <img :src="product.image" :alt="product.imageAlt" class="h-full w-full object-cover" />
            </figure>

            <!-- Details Section -->
            <div class="space-y-6">
                <!-- Badge -->
                <div v-if="product.badge" class="badge badge-lg badge-primary">
                    {{ product.badge }}
                </div>

                <!-- Title -->
                <h1 class="text-3xl font-bold md:text-4xl">{{ currentProduct.name }}</h1>

                <!-- Description -->
                <p class="text-lg leading-relaxed text-base-content/80">
                    {{ currentProduct.description }}
                </p>

                <!-- Price Section -->
                <div class="space-y-2">
                    <div class="flex items-center gap-4">
                        <span class="text-4xl font-bold text-success">
                            {{ formattedDiscountedPrice }}
                        </span>
                        <span class="text-2xl line-through opacity-50">
                            {{ formattedPrice }}
                        </span>
                    </div>
                    <div v-if="currentProduct.discount" class="badge badge-lg badge-error">
                        Save {{ discountPercentage }}%
                    </div>
                </div>

                <!-- Stock Status -->
                <div class="divider"></div>
                <div class="space-y-4">
                    <div v-if="currentProduct.stock > 0" class="badge badge-lg badge-success text-white">
                        ✓ In Stock ({{ currentProduct.stock }} available)
                    </div>
                    <div v-else class="badge badge-lg badge-error bg-opacity-70 text-white">
                        ✗ Out of Stock
                    </div>
                </div>

                <!-- Tags -->
                <div class="flex flex-wrap gap-2">
                    <span v-for="tag in currentProduct.tags" :key="tag" class="badge badge-outline">
                        {{ tag }}
                    </span>
                </div>

                <!-- Add to Cart Button -->
                <button type="button" class="btn btn-lg btn-primary w-full" :disabled="currentProduct.stock === 0"
                    @click="handleAddToCart">
                    {{ currentProduct.stock > 0 ? "Add to Cart" : "Out of Stock" }}
                </button>

                <!-- Product Details List -->
                <div class="divider"></div>
                <div class="space-y-3 rounded-lg bg-base-200 p-4">
                    <h3 class="font-bold">Product Details:</h3>
                    <ul class="space-y-2 text-sm">
                        <li><strong>Product ID:</strong> #{{ currentProduct.id }}</li>
                        <li><strong>Stock Quantity:</strong> {{ currentProduct.stock }} units</li>
                        <li><strong>Category:</strong> {{ currentProduct.tags.join(", ") }}</li>
                    </ul>
                </div>
            </div>
        </div>
    </article>
</template>
