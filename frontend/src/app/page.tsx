'use client';

import { useRef } from 'react';
import ProductList from '@/components/ProductList';
import AddProductForm from '@/components/AddProductForm';

export default function Home() {
  const productListRef = useRef<{ refetch: () => void }>(null);

  const handleProductAdded = () => {
    // Trigger refetch in ProductList without unmounting it
    productListRef.current?.refetch();
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Inventory Management System
          </h1>
          <p className="text-gray-600">
            Manage your products efficiently with real-time updates
          </p>
        </div>

        <div className="mb-6">
          <AddProductForm onSuccess={handleProductAdded} />
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Products
          </h2>
          <ProductList ref={productListRef} />
        </div>
      </div>
    </main>
  );
}
