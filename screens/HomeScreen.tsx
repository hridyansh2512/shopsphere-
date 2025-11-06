import React, { useEffect, useState } from 'react';
import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import { Product, Category, Screen } from '../types';
import { getProducts, getCategories } from '../data';
import { useAppContext } from '../hooks/useAppContext';

const HomeScreen: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { navigateTo } = useAppContext();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [productsData, categoriesData] = await Promise.all([getProducts(), getCategories()]);
      setProducts(productsData);
      setCategories(categoriesData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const heroBanners = [
    <img key="1" src="https://loremflickr.com/1200/400/shopping,sale" alt="Promotion 1" className="w-full h-48 md:h-96 object-cover" />,
    <img key="2" src="https://loremflickr.com/1200/400/technology,sale" alt="Promotion 2" className="w-full h-48 md:h-96 object-cover" />,
    <img key="3" src="https://loremflickr.com/1200/400/fashion,style,sale" alt="Promotion 3" className="w-full h-48 md:h-96 object-cover" />,
  ];

  if (loading) {
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-[#131921]"></div>
        </div>
    );
  }

  return (
    <div className="space-y-4">
      <Carousel items={heroBanners} />
      
      <div className="container mx-auto px-4 space-y-8">
        {/* Categories Section */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Shop by Category</h2>
          <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4">
            {categories.map(category => (
              <div 
                key={category.id} 
                className="flex-shrink-0 w-24 text-center cursor-pointer"
                onClick={() => navigateTo({ screen: Screen.SEARCH, searchQuery: category.name })}>
                <img src={category.image} alt={category.name} className="w-20 h-20 mx-auto rounded-full object-cover shadow-md" />
                <p className="mt-2 text-sm font-semibold">{category.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Deals of the Day */}
        <section className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Deals of the Day</h2>
           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.slice(0, 5).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Recommended for You */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recommended for You</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.slice(5, 10).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomeScreen;