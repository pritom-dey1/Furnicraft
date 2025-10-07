import React from 'react'
import Banner from '../Components/Banner'
import Features from '../Components/Features'
import { useLoaderData } from 'react-router'
import Products from '../Components/Products'
import useProduct from '../Hooks/useProduct'

const Home = () => {
  const data = useLoaderData();
  const data1 = useProduct();
  console.log(data1);
  
  return (
    <div>
        <Banner></Banner>
        <Features></Features>
        <Products data={data}></Products>
    </div>
  )
}

export default Home