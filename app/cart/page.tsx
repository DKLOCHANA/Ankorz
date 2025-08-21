
'use client';

import { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cartItems') || '[]');
    setCartItems(items);
    setLoading(false);
  }, []);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }

    const updatedItems = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedItems);
    localStorage.setItem('cartItems', JSON.stringify(updatedItems));
  };

  const removeItem = (id: number) => {
    const updatedItems = cartItems.filter(item => item.id !== id);
    setCartItems(updatedItems);
    localStorage.setItem('cartItems', JSON.stringify(updatedItems));
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007BFF] mx-auto"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#0A0A0A] mb-2">Industrial Shopping Cart</h1>
          <nav className="text-sm text-[#A8A8A8]">
            <Link href="/" className="hover:text-[#007BFF] cursor-pointer">Home</Link>
            <i className="ri-arrow-right-s-line mx-2"></i>
            <span className="text-[#0A0A0A]">Shopping Cart</span>
          </nav>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="w-24 h-24 flex items-center justify-center mx-auto mb-6 bg-gray-100 rounded-full">
              <i className="ri-shopping-cart-line text-gray-400 text-4xl"></i>
            </div>
            <h2 className="text-2xl font-semibold text-[#0A0A0A] mb-4">Your cart is empty</h2>
            <p className="text-[#A8A8A8] mb-8">Start shopping for industrial equipment and add items to your cart.</p>
            <Link href="/shop" className="bg-[#007BFF] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#33A1FF] transition-colors cursor-pointer inline-block whitespace-nowrap">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-[#0A0A0A]">Cart Items ({cartItems.length})</h2>
                </div>
                
                <div className="divide-y divide-gray-200">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-6 flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover object-top rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-[#0A0A0A] mb-1">{item.name}</h3>
                        <p className="text-[#007BFF] font-semibold">SAR {item.price.toLocaleString()}</p>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-2 text-[#A8A8A8] hover:text-[#007BFF] cursor-pointer"
                          >
                            <i className="ri-subtract-line"></i>
                          </button>
                          <span className="px-4 py-2 text-center min-w-[50px]">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-2 text-[#A8A8A8] hover:text-[#007BFF] cursor-pointer"
                          >
                            <i className="ri-add-line"></i>
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#007BFF] cursor-pointer rounded-full hover:bg-blue-50 transition-colors"
                        >
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-lg font-semibold text-[#0A0A0A]">
                          SAR {(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                <h2 className="text-xl font-semibold text-[#0A0A0A] mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[#A8A8A8]">Subtotal</span>
                    <span className="font-semibold">SAR {getTotalPrice().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#A8A8A8]">Shipping</span>
                    <span className="text-green-600 font-medium">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#A8A8A8]">VAT (15%)</span>
                    <span className="font-semibold">SAR {(getTotalPrice() * 0.15).toLocaleString()}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-[#0A0A0A]">Total</span>
                      <span className="text-xl font-bold text-[#007BFF]">
                        SAR {(getTotalPrice() * 1.15).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/checkout"
                    className="w-full bg-[#007BFF] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#33A1FF] transition-colors cursor-pointer text-center block whitespace-nowrap"
                  >
                    <i className="ri-secure-payment-line mr-2"></i>
                    Proceed to Checkout
                  </Link>
                  
                  <Link
                    href="/shop"
                    className="w-full border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors cursor-pointer text-center block whitespace-nowrap"
                  >
                    Continue Shopping
                  </Link>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="ri-information-line text-[#007BFF]"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#007BFF] mb-1">Industrial Delivery</h3>
                      <p className="text-[#007BFF] text-sm">
                        Free delivery for orders over SAR 50,000. Specialized handling for heavy industrial equipment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}