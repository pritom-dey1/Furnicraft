import React, { useState, useMemo } from 'react'
import useProduct from '../Hooks/useProduct'
import ProductCard from '../Components/ProductCard';

const Products = () => {
  const [product] = useProduct();
  const [search , setSearch] = useState('');

  const senetizeSearch = search.trim().toLowerCase();

  const searchResult = useMemo(() => {
    if (!senetizeSearch) return product;
    return product.filter(p =>
      p.name.toLowerCase().includes(senetizeSearch)
    );
  }, [product, senetizeSearch]); 

  return (
    <div>
      <div className='pt-28 flex justify-between w-[93%] max-w-[1300px] mx-auto'>
        <h2 className='text-3xl text-center font-semibold'>
          All Products 
          <span className='text-[#101828] text-[16px]'>({searchResult.length})</span>
        </h2>
        <input
          onChange={(e) => setSearch(e.target.value)}
          className='border-[1px] border-[#101828a6] rounded-[5px] px-5 w-[300px]'
          placeholder='Search Products'
          type="search"
          name="search"
          id="search"
        />
      </div>

      <div className='flex flex-wrap items-center justify-center gap-7 w-[95%] mx-auto max-w-[1300px] py-12'>
        {searchResult.length > 0 ? (
          searchResult.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  )
}

export default Products
