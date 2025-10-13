import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProductsByCategory } from '../hooks/useProducts';
import './CategoryPage.css';

const CategoryPage = () => {
  const { category, subcategory } = useParams();
  const { products: filteredProducts, loading, error } = useProductsByCategory(category, subcategory);

  const getTitle = () => {
    if (subcategory) {
      return `${subcategory.charAt(0).toUpperCase() + subcategory.slice(1)} ${category?.charAt(0).toUpperCase() + category?.slice(1)}`;
    }
    return category?.charAt(0).toUpperCase() + category?.slice(1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <p className="text-red-600 mb-4">Error loading products: {error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {getTitle()}
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} products found
          </p>
        </div>

        {category === 'medicine' && !subcategory && (
          <div className="mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Browse Medicine by Type</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href="/medicine/prescribed"
                  className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition duration-300"
                >
                  <h3 className="font-medium text-gray-900">Prescribed Medicine</h3>
                  <p className="text-sm text-gray-600">Requires valid prescription</p>
                </a>
                <a
                  href="/medicine/over-the-counter"
                  className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition duration-300"
                >
                  <h3 className="font-medium text-gray-900">Over-the-counter</h3>
                  <p className="text-sm text-gray-600">Available without prescription</p>
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;