import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlist(savedWishlist);
  }, []);

  // remove from wishlist
  const handleRemove = (id) => {
    const updated = wishlist.filter(item => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    toast.info('🗑️ Removed from wishlist!', { autoClose: 1500, position: 'top-center', theme: 'colored' });
  };

  return (
    <div className=" bg-gray-50 py-30">
      <h2 className="text-3xl font-bold text-center mb-8">My Wishlist ({wishlist.length})</h2>
      {wishlist.length === 0 ? (
        <p className="text-center text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 px-4">
          {wishlist.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-1">{item.name}</h3>
                <p className="text-gray-600 mb-2">Category: {item.category}</p>
                <p className="text-gray-700 font-bold mb-2">${item.price}</p>
                <p className="text-gray-500 text-sm mb-4">Material: {item.material}</p>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-md transition-colors duration-200"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
