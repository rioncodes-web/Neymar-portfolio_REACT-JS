import React from 'react'
import { Banner } from '../components/Banner'
import { About } from '../components/About'
import { MyPort } from '../components/MyPort'
import { Projects } from '../components/Projects'
import { Service } from '../components/Service'
import { ServiceSingle } from '../common/ServiceSingle'
import { Awards } from '../components/Awards'
import { Blog } from '../components/Blog'
import { Subscribe } from '../components/Subscribe'
import { Footer } from '../components/Footer'



export const Home = () => {
  return (
    <>
    <Banner/>
    <About/>
    <MyPort/>
    <Projects/>
    <Service/>
    <Awards/>
    <Blog/>
    <Subscribe/>
    <Footer/>
    </>
  )
}
