import React from 'react'
import Primary_buttons from './Buttons/Primary_buttons'
import Secondary_Button from './Buttons/Secondary_Button'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className='bg-[#101828]  fixed w-full z-10'>
        <div className='flex justify-between max-w-[1300px] mx-auto py-4 w-[95%] items-center '>
            <div className='w-[20%]'>
                <h2 className='text-2xl  font-semibold text-[#fff]'>FurniCraft</h2>
            </div>
            <div>
                <ul className='flex w-[60%] uppercase gap-6 font-medium text-[#fff]'>
                    <NavLink to='/' >Home</NavLink>
                    <NavLink to='/Products' >Products</NavLink>
                    <NavLink to='/wishlist' >Wishlist</NavLink>
                    <NavLink to='/Contact' >Contact</NavLink>
                </ul>
            </div>
            <div className='flex w-[20%] justify-end gap-3'>
                <Primary_buttons btntext="Login"></Primary_buttons>
                <Secondary_Button btntext="Sign Up"></Secondary_Button>
            </div>
        </div>
    </div>
  )
}

export default Navbar