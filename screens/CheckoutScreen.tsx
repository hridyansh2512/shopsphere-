
import React, { useState } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Address, Screen } from '../types';

const CheckoutScreen: React.FC = () => {
  const { user, cart, placeOrder, navigateTo } = useAppContext();
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(
    user?.addresses.find(a => a.isDefault) || null
  );
  const [selectedPayment, setSelectedPayment] = useState('credit_card');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    if (selectedAddress && cart.length > 0) {
      placeOrder({
        items: cart,
        total: subtotal,
        status: 'Processing',
        shippingAddress: selectedAddress
      });
      setStep(4); // Move to confirmation step
    }
  };

  if (!user) return <div>Please log in to proceed.</div>;

  return (
    <div className="bg-white min-h-screen">
       <header className="bg-gray-50 border-b p-4 text-center">
            <h1 className="text-2xl font-bold text-[#131921]">
              Shop<span className="text-[#FF9900]">Sphere</span> Checkout
            </h1>
        </header>

      <div className="container mx-auto p-4 md:p-8">
        {step === 1 && (
          <AddressStep
            addresses={user.addresses}
            selectedAddress={selectedAddress}
            onSelect={setSelectedAddress}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <PaymentStep
            selectedPayment={selectedPayment}
            onSelect={setSelectedPayment}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <ReviewStep
            subtotal={subtotal}
            shippingAddress={selectedAddress!}
            paymentMethod={selectedPayment}
            onPlaceOrder={handlePlaceOrder}
            onBack={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <ConfirmationStep />
        )}
      </div>
    </div>
  );
};

// Address Step Component
const AddressStep: React.FC<{ addresses: Address[], selectedAddress: Address | null, onSelect: (addr: Address) => void, onNext: () => void }> =
  ({ addresses, selectedAddress, onSelect, onNext }) => (
    <div>
      <h2 className="text-2xl font-bold mb-4">1. Select a shipping address</h2>
      <div className="space-y-4">
        {addresses.map(addr => (
          <div
            key={addr.id}
            onClick={() => onSelect(addr)}
            className={`p-4 border rounded-lg cursor-pointer ${selectedAddress?.id === addr.id ? 'border-[#FF9900] ring-2 ring-[#FF9900]' : 'border-gray-300'}`}
          >
            <p className="font-bold">{addr.name}</p>
            <p>{addr.street}</p>
            <p>{addr.city}, {addr.state} {addr.zip}</p>
            <p>Phone: {addr.phone}</p>
          </div>
        ))}
      </div>
      <button disabled={!selectedAddress} onClick={onNext} className="mt-6 w-full bg-[#FF9900] text-[#131921] font-bold py-3 rounded-lg hover:bg-yellow-500 transition disabled:bg-gray-300">
        Use this address
      </button>
    </div>
  );

// Payment Step Component
const PaymentStep: React.FC<{ selectedPayment: string, onSelect: (method: string) => void, onNext: () => void, onBack: () => void }> =
  ({ selectedPayment, onSelect, onNext, onBack }) => {
    const paymentMethods = [
      { id: 'credit_card', name: 'Credit or debit card' },
      { id: 'wallet', name: 'Shop-Sphere Wallet' },
      { id: 'cod', name: 'Cash on Delivery' }
    ];
    return (
      <div>
        <h2 className="text-2xl font-bold mb-4">2. Choose a payment method</h2>
        <div className="space-y-4">
          {paymentMethods.map(method => (
            <div
              key={method.id}
              onClick={() => onSelect(method.id)}
              className={`p-4 border rounded-lg cursor-pointer flex items-center gap-4 ${selectedPayment === method.id ? 'border-[#FF9900] ring-2 ring-[#FF9900]' : 'border-gray-300'}`}
            >
              <input type="radio" name="payment" value={method.id} checked={selectedPayment === method.id} readOnly className="h-4 w-4 text-[#FF9900] focus:ring-[#FF9900]" />
              <label>{method.name}</label>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-6">
          <button onClick={onBack} className="w-full bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition">Back</button>
          <button onClick={onNext} className="w-full bg-[#FF9900] text-[#131921] font-bold py-3 rounded-lg hover:bg-yellow-500 transition">Continue</button>
        </div>
      </div>
    );
  };
  
// Review Step Component
const ReviewStep: React.FC<{ subtotal: number, shippingAddress: Address, paymentMethod: string, onPlaceOrder: () => void, onBack: () => void }> =
  ({ subtotal, shippingAddress, paymentMethod, onPlaceOrder, onBack }) => {
    const { cart } = useAppContext();
    return (
      <div>
        <h2 className="text-2xl font-bold mb-4">3. Review items and shipping</h2>
        <div className="border rounded-lg p-4">
            <h3 className="font-bold mb-2">Shipping to:</h3>
            <p>{shippingAddress.name}, {shippingAddress.street}, {shippingAddress.city}</p>
            <h3 className="font-bold mt-4 mb-2">Payment method:</h3>
            <p>{paymentMethod.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
        </div>
        <div className="mt-6 border rounded-lg p-4">
            <h3 className="font-bold mb-2">Order Summary</h3>
            <div className="space-y-4">
              {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                          <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded-md" />
                          <div>
                              <p className="font-semibold">{item.product.name}</p>
                              <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                          </div>
                      </div>
                      <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
              ))}
            </div>
            <hr className="my-4" />
            <div className="flex justify-between font-bold text-xl">
                <p>Order Total:</p>
                <p>${subtotal.toFixed(2)}</p>
            </div>
        </div>
        <div className="flex gap-4 mt-6">
          <button onClick={onBack} className="w-full bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition">Back</button>
          <button onClick={onPlaceOrder} className="w-full bg-[#FF9900] text-[#131921] font-bold py-3 rounded-lg hover:bg-yellow-500 transition">Place your order</button>
        </div>
      </div>
    );
  };
  
// Confirmation Step Component
const ConfirmationStep: React.FC = () => {
    const { navigateTo } = useAppContext();
    return (
        <div className="text-center p-10">
            <div className="w-24 h-24 mx-auto mb-4 text-green-500">
                <svg xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h2 className="text-3xl font-bold text-green-600 mb-2">Order Confirmed!</h2>
            <p className="text-gray-700 mb-6">Thank you for your purchase. You will receive an email confirmation shortly.</p>
            <div className="flex justify-center gap-4">
                <button onClick={() => navigateTo({ screen: Screen.HOME })} className="bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition">Continue Shopping</button>
                <button onClick={() => navigateTo({ screen: Screen.ORDERS })} className="bg-[#131921] text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition">View Orders</button>
            </div>
        </div>
    );
};


export default CheckoutScreen;
