
import React, { useEffect, useState } from 'react';
import { Product, Screen } from '../types';
import { getProductById } from '../data';
import StarRating from '../components/StarRating';
import ProductCard from '../components/ProductCard';
import { products as allProducts } from '../data';
import { useAppContext } from '../hooks/useAppContext';

interface ProductDetailScreenProps {
  productId: string;
}

const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({ productId }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { navigateTo, addToCart } = useAppContext();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const data = await getProductById(productId);
      if (data) {
        setProduct(data);
        setSelectedImage(data.images[0]);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [productId]);

  if (loading) {
    return <div className="text-center p-10">Loading product...</div>;
  }

  if (!product) {
    return <div className="text-center p-10">Product not found.</div>;
  }
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Optionally, show a confirmation message or navigate to cart
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigateTo({ screen: Screen.CART });
  };


  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const recommendedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 5);

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div>
            <div className="mb-4 bg-gray-100 rounded-lg flex items-center justify-center h-96">
                <img src={selectedImage || ''} alt={product.name} className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} view ${index + 1}`}
                  className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${selectedImage === img ? 'border-[#FF9900]' : 'border-transparent'}`}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
            <p className="text-sm text-gray-500 mt-1">by {product.brand}</p>
            <div className="flex items-center my-4">
              <StarRating rating={product.rating} />
              <span className="text-sm text-gray-600 ml-2">{product.reviewsCount} ratings</span>
            </div>
            <hr />
            <div className="my-4">
                <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-red-600">${product.price.toFixed(2)}</span>
                    {discount > 0 && <span className="text-xl font-semibold text-green-600 bg-green-100 px-2 py-1 rounded-md">{discount}% off</span>}
                </div>
                <p className="text-md text-gray-500">M.R.P.: <span className="line-through">${product.mrp.toFixed(2)}</span></p>
            </div>
            <p className="text-green-600 font-semibold">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</p>
            <p className="text-gray-700 mt-4">{product.description}</p>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-12">
            <h2 className="text-2xl font-bold border-b pb-2 mb-4">Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 p-3 rounded-md">
                        <p className="font-semibold text-gray-600">{key}</p>
                        <p className="text-gray-800">{value}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Recommended Products */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">Customers also bought</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {recommendedProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* Sticky bottom bar for CTAs */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t shadow-lg flex gap-4 md:hidden">
        <button onClick={handleAddToCart} className="w-full py-3 bg-gray-200 text-gray-800 font-bold rounded-lg hover:bg-gray-300 transition">Add to Cart</button>
        <button onClick={handleBuyNow} className="w-full py-3 bg-[#FF9900] text-[#131921] font-bold rounded-lg hover:bg-yellow-500 transition">Buy Now</button>
      </div>

      {/* Desktop sidebar for CTAs */}
       <div className="hidden md:block fixed right-8 top-1/3">
           <div className="border p-4 rounded-lg shadow-lg bg-white w-64 space-y-4">
               <div className="flex items-center gap-2">
                   <label htmlFor="quantity">Qty:</label>
                   <select 
                        id="quantity" 
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="p-2 border rounded-md"
                    >
                        {[...Array(Math.min(product.stock, 10)).keys()].map(i => (
                            <option key={i+1} value={i+1}>{i+1}</option>
                        ))}
                   </select>
               </div>
                <button onClick={handleAddToCart} className="w-full py-3 bg-[#FFD814] text-[#0F1111] font-bold rounded-full hover:bg-yellow-400 transition">Add to Cart</button>
                <button onClick={handleBuyNow} className="w-full py-3 bg-[#FFA41C] text-[#0F1111] font-bold rounded-full hover:bg-yellow-500 transition">Buy Now</button>
           </div>
       </div>

    </div>
  );
};

export default ProductDetailScreen;
