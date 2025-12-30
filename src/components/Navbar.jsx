import React from 'react'
import logo from '../assets/images/logo.png'
import { Link, NavLink } from 'react-router'
import { CiSearch } from "react-icons/ci";

export const Navbar = () => {
  return (
    <>
    <nav id='navbar' className='bg-[#F9F4F1] sticky top-0 left-0'>
      <div className='container'>
        <div className='row py-[27px] flex justify-between items-center'>
          <Link to={'/'} className='logo'>
            <img src={logo} alt="logo" />
          </Link>
          <div className='menuItems'>
            <ul className='flex items-center gap-[86px] font-jost text-primary'>
              <li><NavLink to="/" className={({ isActive}) =>isActive ?"" : ""}>Home</NavLink></li>
              <li><NavLink to="#" className={({ isActive}) =>isActive ?"" : ""}>Projects</NavLink></li>
              <li><NavLink to="#" className={({ isActive}) =>isActive ?"" : ""}>Pages</NavLink></li>
              <li><NavLink to="#" className={({ isActive}) =>isActive ?"" : ""}>Blog</NavLink></li>
              <li><NavLink to="#" className={({ isActive}) =>isActive ?"" : ""}>Contact</NavLink></li>
            </ul>
          </div>
          <div className='menuButtons flex justify-between items-center'>
            <div className='w-120px h-[40px] rounded-[25px] bg-[#DDDAD0] flex justify-between items-center'><input type="text" placeholder='Search' className='w-[85%] ml-[10px] border-none outline-none'/><CiSearch className='text-[20px] mr-[10px]'/></div>
          </div>
        </div>
      </div>
    </nav>
    <span className='flex border border-[#D3DCD4]'></span>
    </>
  )
}
