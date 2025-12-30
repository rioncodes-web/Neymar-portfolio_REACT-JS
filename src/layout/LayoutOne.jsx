import React from 'react'
import { Home } from '../pages/Home'
import { Outlet } from 'react-router'
import { Navbar } from '../components/Navbar'

export const LayoutOne = () => {
  return (
    <>
    <Navbar/>
   <Outlet/>
    </>
  )
}
