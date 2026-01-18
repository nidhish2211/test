import { StrictMode, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Home'
import Admin from './pages/Admin'
function App() {
  const [count, setCount] = useState(0)
  const name="Nidhish"

  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/admin" element={<Admin username={name}/>}/>
      </Routes>
     </BrowserRouter>
   
  )
}

export default App
