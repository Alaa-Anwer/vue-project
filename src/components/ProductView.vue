<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useCartStore } from "@/stores/cartStore";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  ctaLabel: {
    type: String,
    default: "Add to Cart",
  },
});

const cartStore = useCartStore();

const formattedPrice = computed(() =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(props.product.price),
);

const stockLabel = computed(() =>
  props.product.stock > 0 ? `${props.product.stock} in stock` : "Out of stock",
);
const stockClass = computed(() => (props.product.stock > 0 ? "badge-success" : "badge-error"));

const handleAddToCart = () => {
  // Add to cart only if stock is available
  // Note: Stock is read-only and NOT modified by cart operations
  if (props.product.stock > 0) {
    cartStore.addToCart(props.product);
  }
};

onMounted(() => {
  console.log("[ProductView] Mounted");
});

onUnmounted(() => {
  console.log("[ProductView] Unmounted");
});
</script>

<template>
  <article class="space-y-5">
    <h1 class="text-3xl font-bold md:text-4xl">{{ product.title }}</h1>

    <p class="text-base-content/80">
      {{ product.description }}
    </p>

    <div class="flex flex-wrap gap-2">
      <span v-for="tag in product.tags" :key="tag" class="badge badge-outline">
        #{{ tag }}
      </span>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <p class="text-2xl font-semibold">{{ formattedPrice }}</p>
      <span class="badge" :class="stockClass">{{ stockLabel }}</span>
    </div>

    <button class="btn btn-primary btn-wide" :disabled="product.stock === 0" @click="handleAddToCart">
      {{ ctaLabel }}
    </button>
  </article>
</template>
