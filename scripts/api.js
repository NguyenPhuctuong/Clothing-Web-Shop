// Fetch products from Fake Store API
const API_URL = 'https://fakestoreapi.com/products';

async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    const products = await response.json();
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

async function fetchProductById(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const product = await response.json();
    return product;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

async function fetchProductsByCategory(category) {
  try {
    const response = await fetch(`${API_URL}/category/${category}`);
    const products = await response.json();
    return products;
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }
}

async function fetchCategories() {
  try {
    const response = await fetch('https://fakestoreapi.com/products/categories');
    const categories = await response.json();
    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}