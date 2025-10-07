import React from "react";
import ProductCard from "./ProductCard";
import { NavLink } from "react-router";

const Products = ({ data }) => {
  let products = Array.isArray(data) ? data : JSON.parse(data);
  let FeaturesProduct = products.slice(0, 6)

  return (
    <div>
      <h2 className="text-3xl text-center mt-12 font-semibold ">Inspiration Collection</h2>

      <div className="flex flex-wrap items-center justify-center gap-7 w-[95%] mx-auto max-w-[1300px] py-12 ">
        {FeaturesProduct.length > 0 ? (
          FeaturesProduct.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
      <NavLink className={'flex justify-center mb-12 text-[#101828] font-semibold'} to='/Products'>See All Products</NavLink>
    </div>
  );
};

export default Products;
