import { createSlice } from '@reduxjs/toolkit';

const SEED_PRODUCTS = [
  { id: '1', name: 'Wireless Headphones', price: 2999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 50, description: 'Premium sound quality with noise cancellation. Up to 30hrs battery life.', rating: 4.5, reviews: 128 },
  { id: '2', name: 'Running Sneakers', price: 3499, category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 30, description: 'Lightweight and breathable running shoes with advanced cushioning.', rating: 4.3, reviews: 95 },
  { id: '3', name: 'Smart Watch', price: 8999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 20, description: 'Track fitness, notifications, and more. Water resistant up to 50m.', rating: 4.7, reviews: 210 },
  { id: '4', name: 'Leather Wallet', price: 999, category: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400', stock: 100, description: 'Slim genuine leather wallet with RFID protection. Multiple card slots.', rating: 4.2, reviews: 67 },
  { id: '5', name: 'Backpack', price: 1999, category: 'Bags', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 45, description: 'Water-resistant 30L backpack with laptop compartment and USB charging port.', rating: 4.6, reviews: 154 },
  { id: '6', name: 'Sunglasses', price: 1499, category: 'Accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400', stock: 60, description: 'UV400 polarized lenses with lightweight frame. Unisex design.', rating: 4.1, reviews: 88 },
  { id: '7', name: 'Coffee Maker', price: 4599, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', stock: 15, description: 'Brew perfect coffee every time. 12-cup capacity with programmable timer.', rating: 4.4, reviews: 73 },
  { id: '8', name: 'Yoga Mat', price: 799, category: 'Sports', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', stock: 80, description: 'Non-slip 6mm thick yoga mat. Eco-friendly TPE material.', rating: 4.3, reviews: 112 },
  { id: '9', name: 'Bluetooth Speaker', price: 2499, category: 'Electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', stock: 35, description: '360° surround sound with 20hr battery. IPX7 waterproof rating.', rating: 4.5, reviews: 189 },
  { id: '10', name: 'Denim Jacket', price: 2199, category: 'Clothing', image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400', stock: 25, description: 'Classic denim jacket with modern fit. Available in multiple sizes.', rating: 4.0, reviews: 56 },
  { id: '11', name: 'Mechanical Keyboard', price: 5999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', stock: 18, description: 'TKL layout with Cherry MX switches. RGB backlit keys.', rating: 4.8, reviews: 234 },
  { id: '12', name: 'Water Bottle', price: 599, category: 'Sports', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', stock: 120, description: 'Insulated stainless steel bottle. Keeps cold 24hrs, hot 12hrs.', rating: 4.6, reviews: 321 },
  { id: '13', name: 'Banarasi Silk Saree', price: 4999, category: 'Clothing', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400', stock: 15, description: 'Exquisite Banarasi silk saree handwoven in Varanasi, featuring intricate golden zari work and rich borders.', rating: 4.8, reviews: 42 },
  { id: '14', name: 'Handcrafted Brass Diya', price: 1299, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1605884949171-ecdc0a969623?w=400', stock: 25, description: 'Traditional oil lamp made of premium brass, perfect for home decor, festivals, and spiritual settings.', rating: 4.6, reviews: 34 },
  { id: '15', name: 'Kolhapuri Leather Chappals', price: 1499, category: 'Footwear', image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400', stock: 20, description: 'Authentic hand-stitched leather footwear from Kolhapur, showcasing classic Indian craftsmanship.', rating: 4.4, reviews: 19 },
  { id: '16', name: 'Handmade Jute Tote Bag', price: 899, category: 'Bags', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400', stock: 40, description: 'Eco-friendly, sturdy jute bag with colorful hand-embroidered traditional Indian patterns.', rating: 4.5, reviews: 28 },
];

const loadProducts = () => {
  try {
    const stored = localStorage.getItem('ecom_products');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.length < 16) {
        localStorage.setItem('ecom_products', JSON.stringify(SEED_PRODUCTS));
        return SEED_PRODUCTS;
      }
      return parsed;
    }
    localStorage.setItem('ecom_products', JSON.stringify(SEED_PRODUCTS));
    return SEED_PRODUCTS;
  } catch {
    return SEED_PRODUCTS;
  }
};

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: loadProducts(), loading: false },
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
      localStorage.setItem('ecom_products', JSON.stringify(action.payload));
    },
    addProduct: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem('ecom_products', JSON.stringify(state.items));
    },
    updateProduct: (state, action) => {
      const idx = state.items.findIndex(p => p.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
      localStorage.setItem('ecom_products', JSON.stringify(state.items));
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload);
      localStorage.setItem('ecom_products', JSON.stringify(state.items));
    },
  },
});

export const { setProducts, addProduct, updateProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;
