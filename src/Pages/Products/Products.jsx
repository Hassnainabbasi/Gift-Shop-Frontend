import React, { useEffect, useState } from "react";
import CategoryProducts from "../../Components/CategoryProducts/CategoryProducts";
import { fetchAllProducts } from "../../api";
import { toast } from "react-hot-toast";
function Products() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetchAllProducts();

      // Handle different API response formats
      let productArray = [];
      if (Array.isArray(response)) {
        productArray = response;
      } else if (response?.data && Array.isArray(response.data)) {
        productArray = response.data;
      } else if (response?.products && Array.isArray(response.products)) {
        productArray = response.products;
      }


      if (productArray.length === 0) {
        setError("No products available");
        setLoading(false);
        return;
      }

      const categoryMap = {};
      productArray.forEach((product) => {
        const category = product.category || "Uncategorized";

        if (!categoryMap[category]) {
          categoryMap[category] = [];
        }

        categoryMap[category].push(product);
      });

      const groupedArray = Object.keys(categoryMap).map(
        (categoryName, index) => ({
          catId: index + 1,
          category: categoryName,
          products: categoryMap[categoryName],
        })
      );

      setGroups(groupedArray);
    } catch (err) {
      console.error(" Failed to load products:", err);
      setError(err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section className="py-10 text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pink-500 mx-auto mb-4"></div>
        <p className="text-lg text-gray-600">Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 text-center bg-gradient-to-br from-[#fff5f5] to-[#ffeef7]">
        <div className="max-w-md mx-auto bg-white border-2 border-pink-200 rounded-2xl p-8 shadow-lg">
          <div className="text-6xl mb-4">🎁</div>
          <p className="text-xl font-semibold text-gray-800 mb-2">{error}</p>
          <p className="text-gray-600 mb-6">We're working on adding amazing products for you!</p>
          <button
            onClick={loadProducts}
            className="px-8 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg hover:from-pink-600 hover:to-pink-700 font-semibold shadow-lg transition-all transform hover:scale-105"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  if (groups.length === 0) {
    return (
      <section className="py-20 text-center bg-gradient-to-br from-[#fff5f5] to-[#ffeef7]">
        <div className="max-w-md mx-auto bg-white border-2 border-pink-200 rounded-2xl p-8 shadow-lg">
          <div className="text-6xl mb-4">🎁</div>
          <p className="text-xl font-semibold text-gray-800 mb-2">No products available</p>
          <p className="text-gray-600">We're working on adding amazing products for you!</p>
        </div>
      </section>
    );
  }

  const categoryOrder = ["protein", "creatine", "preworkout", "weightgainer"];
  const sortedGroups = [...groups].sort((a, b) => {
    const aIndex = categoryOrder.indexOf(
      a.category.toLowerCase().replace(/\s+/g, "")
    );
    const bIndex = categoryOrder.indexOf(
      b.category.toLowerCase().replace(/\s+/g, "")
    );

    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });

  return (
    <section id="products" className="py-10">
      {sortedGroups.map((group) => (
        <CategoryProducts
          key={group.catId}
          product={group}
          catId={group.catId}
        />
      ))}
    </section>
  );
}

export default Products;
