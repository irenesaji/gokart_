"use client";

import { useState } from "react";
import Image from "next/image";

// Product types
type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: "Helmets" | "Gloves" | "Gear" | "Merchandise" | "Accessories";
  rating: number;
  reviews: number;
  description: string;
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
};

type CartItem = Product & {
  quantity: number;
};

// Dummy product data
const products: Product[] = [
  {
    id: "1",
    name: "VGO Pro Racing Helmet",
    price: 12999,
    originalPrice: 15999,
    image: "/background.jpeg", // Using available image as placeholder
    category: "Helmets",
    rating: 4.8,
    reviews: 124,
    description: "Professional grade racing helmet with advanced ventilation and carbon fiber construction.",
    inStock: true,
    isNew: true,
    isSale: true
  },
  {
    id: "2",
    name: "VGO Racing Gloves",
    price: 2499,
    image: "/background.jpeg",
    category: "Gloves",
    rating: 4.6,
    reviews: 89,
    description: "Premium racing gloves with superior grip and comfort for extended racing sessions.",
    inStock: true
  },
  {
    id: "3",
    name: "VGO Team T-Shirt",
    price: 1299,
    image: "/background.jpeg",
    category: "Merchandise",
    rating: 4.7,
    reviews: 156,
    description: "Official VGO Racing team t-shirt made from premium cotton blend.",
    inStock: true,
    isNew: true
  },
  {
    id: "4",
    name: "Racing Suit - VGO Edition",
    price: 8999,
    originalPrice: 10999,
    image: "/background.jpeg",
    category: "Gear",
    rating: 4.9,
    reviews: 67,
    description: "Professional racing suit with fire-resistant material and VGO branding.",
    inStock: true,
    isSale: true
  },
  {
    id: "5",
    name: "VGO Racing Shoes",
    price: 4999,
    image: "/background.jpeg",
    category: "Gear",
    rating: 4.5,
    reviews: 92,
    description: "Lightweight racing shoes designed for optimal pedal feel and control.",
    inStock: false
  },
  {
    id: "6",
    name: "VGO Cap",
    price: 899,
    image: "/background.jpeg",
    category: "Merchandise",
    rating: 4.4,
    reviews: 203,
    description: "Stylish VGO Racing cap with adjustable strap and embroidered logo.",
    inStock: true
  },
  {
    id: "7",
    name: "Racing Neck Brace",
    price: 5999,
    image: "/background.jpeg",
    category: "Accessories",
    rating: 4.7,
    reviews: 45,
    description: "Essential safety accessory for professional racing with VGO certification.",
    inStock: true,
    isNew: true
  },
  {
    id: "8",
    name: "VGO Water Bottle",
    price: 599,
    image: "/background.jpeg",
    category: "Merchandise",
    rating: 4.3,
    reviews: 178,
    description: "Insulated water bottle with VGO Racing branding, perfect for race days.",
    inStock: true
  }
];

const categories = ["All", "Helmets", "Gloves", "Gear", "Merchandise", "Accessories"];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [sortBy, setSortBy] = useState("name");

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low": return a.price - b.price;
      case "price-high": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      default: return a.name.localeCompare(b.name);
    }
  });

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) {
      setCart(cart.filter(item => item.id !== productId));
    } else {
      setCart(cart.map(item => 
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <section className="relative py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
                VGO Racing Shop
              </h1>
              <p className="text-xl text-gray-300">
                Premium go-karting gear and official VGO merchandise
              </p>
            </div>
            <button
              onClick={() => setShowCart(true)}
              className="relative bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg"
            >
              Cart ({getCartItemCount()})
              {getCartItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs w-6 h-6 rounded-full flex items-center justify-center">
                  {getCartItemCount()}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Categories */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? "bg-red-500/20 text-red-400 border border-red-500/30"
                        : "hover:bg-gray-700/50 text-gray-300"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold mb-4">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
              >
                <option value="name">Name A-Z</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map(product => (
                <div key={product.id} className="group relative bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300">
                  {/* Product Badges */}
                  <div className="absolute top-3 left-3 z-10 flex gap-2">
                    {product.isNew && (
                      <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">NEW</span>
                    )}
                    {product.isSale && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">SALE</span>
                    )}
                  </div>

                  {/* Product Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white font-semibold">Out of Stock</span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-2 text-white">{product.name}</h3>
                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
                    
                    {/* Rating */}
                    <div className="flex items-center mb-3">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-gray-600'}`} viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-gray-400 text-sm ml-2">({product.reviews})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl font-bold text-red-500">₹{product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                        )}
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => addToCart(product)}
                      disabled={!product.inStock}
                      className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                        product.inStock
                          ? "bg-gradient-to-r from-red-600 to-red-700 text-white hover:scale-[1.02] hover:shadow-red-500/20 hover:shadow-lg"
                          : "bg-gray-700 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900/95 rounded-2xl p-8 w-full max-w-2xl text-white relative border border-gray-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              onClick={() => setShowCart(false)}
            >
              ✖
            </button>
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Shopping Cart
            </h2>
            
            {cart.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-4">Your cart is empty</p>
                <button
                  onClick={() => setShowCart(false)}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-lg font-semibold hover:scale-[1.02] transition-all duration-300"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center space-x-4 bg-gray-800/50 p-4 rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={60}
                      height={60}
                      className="rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-red-500 font-bold">₹{item.price.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-full"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-full"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => updateCartQuantity(item.id, 0)}
                      className="text-red-500 hover:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-red-500">₹{getCartTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setShowCart(false)}
                      className="flex-1 bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                    >
                      Continue Shopping
                    </button>
                    <button className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-semibold hover:scale-[1.02] transition-all duration-300">
                      Checkout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
