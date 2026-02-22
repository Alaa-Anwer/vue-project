<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { useProductStore } from "@/stores/productStore";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  actionLabel: {
    type: String,
    default: "View Product",
  },
});

const cartStore = useCartStore();
const productStore = useProductStore();

// CRITICAL: Read stock from productStore, not from prop/cart
// This ensures we always display CURRENT stock from single source of truth
const currentProduct = computed(() => {
  return productStore.getProductById(props.product.id) || props.product;
});

const formattedPrice = computed(() =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(currentProduct.value.price),
);

const stockLabel = computed(() =>
  currentProduct.value.stock > 0
    ? `${currentProduct.value.stock} left`
    : "Out of stock",
);

const stockClass = computed(() =>
  currentProduct.value.stock > 0 ? "badge-success" : "badge-error",
);

const handleAddToCart = async () => {
  // Asynchronous add to cart with stock decrease
  // 1. Calls productStore.decreaseStock() (reactive update + API call)
  // 2. Stock decreases immediately in currentProduct
  // 3. UI updates reactively (button disables, stock displays correctly)
  // 4. Then adds to cartStore
  try {
    const result = await cartStore.addToCart(currentProduct.value);
    if (result.success) {
      console.log("✅", result.message);
      // Stock is already updated in productStore (reactive)
      // Component will automatically show new stock value
    } else {
      console.warn("⚠️", result.error);
    }
  } catch (err) {
    console.error("❌ Error adding to cart:", err);
  }
};

onMounted(() => {
  console.log(`[ProductCard] Mounted - ${props.product.name}`);
});

onUnmounted(() => {
  console.log(`[ProductCard] Unmounted - ${props.product.name}`);
});
</script>

<template>
  <article class="card h-full bg-base-100 shadow-md transition hover:shadow-lg">
    <figure class="relative aspect-video overflow-hidden bg-base-200">
      <img :src="currentProduct.image" :alt="currentProduct.imageAlt" class="h-full w-full object-cover"
        loading="lazy" />
      <!-- Badge -->
      <div v-if="currentProduct.badge" class="badge badge-lg absolute right-2 top-2 bg-red-500 text-white">
        {{ currentProduct.badge }}
      </div>
    </figure>

    <div class="card-body gap-3">
      <h3 class="card-title text-lg">{{ currentProduct.name }}</h3>

      <div class="flex flex-wrap gap-1">
        <span v-for="tag in currentProduct.tags" :key="tag" class="badge badge-outline badge-sm">
          #{{ tag }}
        </span>
      </div>

      <div class="card-actions mt-auto items-center justify-between">
        <div>
          <span class="text-lg font-semibold">{{ formattedPrice }}</span>
          <div class="mt-1">
            <span class="badge badge-sm" :class="stockClass">{{
              stockLabel
            }}</span>
          </div>
        </div>
        <div class="space-x-2">
          <button type="button" class="btn btn-sm btn-outline" :disabled="currentProduct.stock === 0"
            @click="handleAddToCart">
            Add Cart
          </button>
          <RouterLink :to="`/product/${currentProduct.id}`">
            <button type="button" class="btn btn-sm btn-primary" :disabled="currentProduct.stock === 0">
              {{ actionLabel }}
            </button>
          </RouterLink>
        </div>
      </div>
    </div>
  </article>
</template>
