
import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { products as allProducts } from '../data';
import ProductCard from '../components/ProductCard';

interface SearchResultsScreenProps {
  query: string;
}

type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'rating';

const SearchResultsScreen: React.FC<SearchResultsScreenProps> = ({ query }) => {
  const [sort, setSort] = useState<SortOption>('relevance');

  const filteredProducts = useMemo(() => {
    let products = allProducts.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );

    switch (sort) {
      case 'price_asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      case 'relevance':
      default:
        // Simple relevance: exact match in name first, then brand, then category
        products.sort((a, b) => {
            const aNameMatch = a.name.toLowerCase().includes(query.toLowerCase());
            const bNameMatch = b.name.toLowerCase().includes(query.toLowerCase());
            if (aNameMatch && !bNameMatch) return -1;
            if (!aNameMatch && bNameMatch) return 1;
            return 0;
        });
        break;
    }
    return products;
  }, [query, sort]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Results for "{query}"</h1>
      <p className="text-gray-600 mb-4">{filteredProducts.length} results found</p>

      <div className="flex justify-between items-center bg-white p-2 rounded-lg shadow-sm mb-6">
        <div>
            {/* Future filter buttons could go here */}
        </div>
        <div>
          <label htmlFor="sort" className="text-sm mr-2">Sort by:</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="p-2 border rounded-md"
          >
            <option value="relevance">Relevance</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <h2 className="text-xl font-semibold">No products found for "{query}"</h2>
          <p className="text-gray-500 mt-2">Try searching for something else.</p>
        </div>
      )}
    </div>
  );
};

export default SearchResultsScreen;
