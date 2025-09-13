import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './navbarPages/Home'
import Course from './navbarPages/Course'
import Callback from './navbarPages/Callback'
import Contect from './navbarPages/Contect'
const Navigation = () => {
  return (
    <>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/course' element={<Course/>}/>
            <Route path='/callback' element={<Callback/>}/>
            <Route path='/contact' element={<Contect/>}/>
        </Routes>
    </>
  )
}

export default Navigation
