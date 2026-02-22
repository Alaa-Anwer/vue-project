import { defineStore } from "pinia";
import { ref } from "vue";
import { useApi } from "@/composables/useApi";

export const useProductStore = defineStore("product", () => {
  const API_BASE_URL = "http://localhost:3000/products";
  const { loading, error, getAll, getOne, update } = useApi(API_BASE_URL);

  const products = ref([]);
  const loadingFetch = ref(false);

  const fetchProducts = async () => {
    loadingFetch.value = true;
    try {
      const data = await getAll();
      products.value = data;
      return data;
    } finally {
      loadingFetch.value = false;
    }
  };

  const getProductById = (id) => {
    return products.value.find((p) => p.id === id);
  };

  const decreaseStock = async (productId) => {
    const product = getProductById(productId);

    if (!product) {
      console.error(`Product with ID ${productId} not found`);
      return {
        success: false,
        product: null,
        error: `Product ${productId} not found`,
      };
    }

    if (product.stock <= 0) {
      console.warn(`Product "${product.name}" is out of stock`);
      return {
        success: false,
        product,
        error: `${product.name} is out of stock`,
      };
    }

    const originalStock = product.stock;
    product.stock--;

    try {
      const response = await fetch(`${API_BASE_URL}/${productId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const updatedProduct = await response.json();

      return {
        success: true,
        product: updatedProduct,
        error: null,
      };
    } catch (err) {
      product.stock = originalStock;
      return {
        success: false,
        product: null,
        error: `Failed to update stock for ${product.name}. Please try again.`,
      };
    }
  };

  return {
    products,
    loadingFetch,
    error,
    fetchProducts,
    getProductById,
    decreaseStock,
  };
});
