
import React from 'react';
import { Product, Screen } from '../types';
import { useAppContext } from '../hooks/useAppContext';
import StarRating from './StarRating';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigateTo } = useAppContext();
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform hover:-translate-y-1 transition-transform duration-300 w-full"
      onClick={() => navigateTo({ screen: Screen.PRODUCT_DETAIL, productDetailId: product.id })}
    >
      <div className="w-full h-48 bg-gray-200">
        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-md font-semibold text-gray-800 truncate">{product.name}</h3>
        <div className="flex items-center my-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500 ml-2">{product.reviewsCount}</span>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</p>
          <p className="text-sm text-gray-500 line-through">${product.mrp.toFixed(2)}</p>
          {discount > 0 && (
            <p className="text-sm font-bold text-green-600">{discount}% off</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
