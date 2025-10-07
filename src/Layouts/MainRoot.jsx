import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const MainRoot = () => {
  return (
    <div display='flex flex-col min-h-screen'>
    <Navbar></Navbar>
    <main className='flex-1'>
        <Outlet></Outlet>
    </main>
    <Footer></Footer>
    </div>
  )
}

export default MainRoot