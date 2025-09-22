import React, { useState, useEffect } from "react";

const Shop = ({ onAddToCart }) => {
  const [fashion, setFashion] = useState([]);

  useEffect(() => {
    const fakeFashion = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const jsonData = await response.json();
      setFashion(jsonData);
    };
    fakeFashion();
  }, []);

  return (
    <div className="container mx-auto px-6 py-10 scroll-mt-20" id="Shop">
      {/* ... header ... */}
            <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">Our Products</h1>
        <p className="text-gray-500 mt-2">Explore our latest fashion items</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {fashion.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <img className="w-full h-56 object-cover" src={item.image} alt={item.title} />
            <div className="p-5">
              <h5 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{item.title}</h5>
              <p className="text-green-600 font-bold text-lg mb-3">${item.price}</p>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.description}</p>

              <button
                onClick={() => onAddToCart(item)}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
