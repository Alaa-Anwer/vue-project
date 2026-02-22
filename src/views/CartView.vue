<script setup>
import { computed, onMounted } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { useProductStore } from "@/stores/productStore";
import { useRouter } from "vue-router";

const cartStore = useCartStore();
const productStore = useProductStore();
const router = useRouter();

onMounted(() => {
    if (!productStore.products.length) {
        productStore.fetchProducts();
    }
});

const cartItems = computed(() => cartStore.getCartItemsWithProducts);

const handleRemoveItem = (productId) => {
    cartStore.removeFromCart(productId);
};

const handleContinueShopping = () => {
    router.push("/");
};
</script>

<template>
    <main class="p-8">
        <h1 class="text-3xl font-bold mb-6">cart</h1>

        <div v-if="cartItems.length === 0" class="text-center py-12">
            <p class="text-lg text-gray-500 mb-4"> Empty card</p>
            <button type="button" class="btn btn-primary" @click="handleContinueShopping">
                 Keep shopping
            </button>
        </div>

        <div v-else class="space-y-4">
            <div v-for="item in cartItems" :key="item.id" class="flex items-center gap-6 p-4 bg-gray-100 rounded-lg">
                <img :src="item.image" :alt="item.name" class="w-24 h-24 object-cover rounded-lg" />

                <div class="flex-1">
                    <h3 class="text-xl font-semibold">{{ item.name }}</h3>
                    <p class="text-lg text-gray-600 mt-2">Quantity: {{ item.quantity }}</p>
                </div>

                <button type="button" @click="handleRemoveItem(item.id)" class="btn btn-error btn-sm">
                    Remove
                </button>
            </div>

            <div class="mt-8">
                <button type="button" class="btn btn-outline" @click="handleContinueShopping">
                    Keep shopping
                </button>
            </div>
        </div>
    </main>
</template>
