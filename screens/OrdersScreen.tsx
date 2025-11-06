
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Order, Screen } from '../types';

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
  const { navigateTo } = useAppContext();
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered': return 'text-green-600';
      case 'Shipped': return 'text-blue-600';
      case 'Processing': return 'text-yellow-600';
      case 'Cancelled': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <div className="flex justify-between items-start border-b pb-2 mb-2">
        <div>
          <p className="font-bold">Order ID: #{order.id.slice(-6)}</p>
          <p className="text-sm text-gray-500">Placed on: {new Date(order.date).toLocaleDateString()}</p>
        </div>
        <p className={`font-bold ${getStatusColor(order.status)}`}>{order.status}</p>
      </div>
      <div className="space-y-2">
        {order.items.slice(0, 2).map(item => (
          <div key={item.product.id} className="flex items-center gap-4">
            <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded" />
            <div>
              <p className="font-semibold text-sm">{item.product.name}</p>
              <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
            </div>
          </div>
        ))}
        {order.items.length > 2 && <p className="text-sm text-gray-500 pl-20">+ {order.items.length - 2} more items</p>}
      </div>
      <div className="flex justify-between items-center mt-4 pt-2 border-t">
        <p className="font-bold">Total: ${order.total.toFixed(2)}</p>
        <button className="text-sm font-semibold text-[#FF9900] hover:underline">View Details</button>
      </div>
    </div>
  );
};


const OrdersScreen: React.FC = () => {
  const { orders } = useAppContext();

  if (!orders || orders.length === 0) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h1 className="text-3xl font-bold mb-4">No Orders Yet</h1>
        <p className="text-gray-600">You haven't placed any orders with us. Let's change that!</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Your Orders</h1>
      <div>
        {orders.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default OrdersScreen;
