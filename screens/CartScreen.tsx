
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Screen, CartItem } from '../types';

const CartItemCard: React.FC<{ item: CartItem }> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useAppContext();
  
  return (
    <div className="flex gap-4 bg-white p-4 rounded-lg shadow">
      <img src={item.product.images[0]} alt={item.product.name} className="w-24 h-24 object-cover rounded-md" />
      <div className="flex-grow">
        <h3 className="font-semibold text-gray-800">{item.product.name}</h3>
        <p className="text-sm text-gray-500">{item.product.brand}</p>
        <p className="font-bold mt-1">${item.product.price.toFixed(2)}</p>
        <div className="flex items-center gap-2 mt-2">
          <label htmlFor={`quantity-${item.product.id}`} className="text-sm">Qty:</label>
          <select
            id={`quantity-${item.product.id}`}
            value={item.quantity}
            onChange={(e) => updateQuantity(item.product.id, Number(e.target.value))}
            className="p-1 border rounded-md"
          >
            {[...Array(Math.min(item.product.stock, 10)).keys()].map(i => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
        </div>
      </div>
      <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 hover:text-red-700 self-start">
        <TrashIcon />
      </button>
    </div>
  );
};

const CartScreen: React.FC = () => {
  const { cart, navigateTo } = useAppContext();
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <button
          onClick={() => navigateTo({ screen: Screen.HOME })}
          className="bg-[#131921] text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <CartItemCard key={item.product.id} item={item} />
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-lg sticky top-32">
            <h2 className="text-xl font-bold border-b pb-2">Order Summary</h2>
            <div className="flex justify-between my-4">
              <span>Subtotal ({totalItems} items)</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between my-4 text-gray-500">
              <span>Shipping</span>
              <span className="font-semibold">FREE</span>
            </div>
            <hr/>
            <div className="flex justify-between my-4 text-2xl font-bold">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigateTo({ screen: Screen.CHECKOUT })}
              className="w-full bg-[#FF9900] text-[#131921] font-bold py-3 rounded-lg hover:bg-yellow-500 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const TrashIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);


export default CartScreen;
