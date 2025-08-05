import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Main from './Pages/Main/Main'
import Create from './Pages/Create/Create'
import Edit from './Pages/Edit/Edit'

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Main />}/>
      <Route path='/Create' element={<Create />}/>
      <Route path='/Edit/:id' element={<Edit />}/>
    </Routes>
    </>
  )
}

export default App
