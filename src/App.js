import React from 'react'
import "./App.css"
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from './Pages/Home'
import Rooms from './Pages/Rooms'
import SingleRoom from './Pages/SingleRoom'

import Error from './Pages/Error'
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/rooms' element={<Rooms/>}/>
      <Route path='/rooms/:slug' element={<SingleRoom/>}/>
      <Route path='*' element={<Error/>}/>

    </Routes>
      
    </BrowserRouter>
  )
}

export default App
