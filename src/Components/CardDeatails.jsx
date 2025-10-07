import React from "react";
import { useParams } from "react-router";
import useProduct from "../Hooks/useProduct";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const CardDeatails = () => {
  const params = useParams();
  const [product] = useProduct();

  const SingleData = product?.find((d) => d.id === Number(params.id));

  if (!SingleData) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500 text-xl">
        Loading product details...
      </div>
    );
  }
  const HandleAddToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const isExist = wishlist.some((item) => item.id === SingleData.id);
    if (isExist) {
      toast.warning("🛒 This product is already in your wishlist!", {
        position: "top-center",
        autoClose: 2000,
        theme: "colored",
      });
    } else {
      wishlist.push(SingleData);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      toast.success("💖 Added to your wishlist!", {
        position: "top-center",
        autoClose: 2000,
        theme: "colored",
      });
    }
  };

  return (
    <div className="pt-16">
      <div className="max-w-6xl mx-auto p-6 ">
        {/* Container */}
        <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-6">
          {/* Left - Image */}
          <div className="flex justify-center items-center">
            <img
              src={SingleData.image}
              alt={SingleData.name}
              className="w-full h-[400px] object-cover rounded-xl shadow-md hover:scale-102 transition-transform duration-300"
            />
          </div>

          {/* Right - Details */}
          <div className="flex flex-col justify-center space-y-4">
            <h2 className="text-3xl font-semibold text-gray-800">
              {SingleData.name}
            </h2>

            <p className="text-gray-600 text-lg">{SingleData.description}</p>

            <div className="grid grid-cols-2 gap-3 text-gray-700 mt-4">
              <p>
                <span className="font-semibold">Category:</span>{" "}
                {SingleData.category}
              </p>
              <p>
                <span className="font-semibold">Material:</span>{" "}
                {SingleData.material}
              </p>
              <p>
                <span className="font-semibold">Dimensions:</span>{" "}
                {SingleData.dimensions}
              </p>
              <p>
                <span className="font-semibold">Stock:</span>{" "}
                {SingleData.stock ? (
                  <span className="text-green-600 font-medium">Available</span>
                ) : (
                  <span className="text-red-500 font-medium">Out of stock</span>
                )}
              </p>
            </div>

            <div className="text-2xl font-bold text-indigo-600 mt-4">
              ${SingleData.price}
            </div>

            <button
              onClick={HandleAddToWishlist}
              className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all w-fit"
            >
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDeatails;
