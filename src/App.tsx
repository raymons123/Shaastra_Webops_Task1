import './App.css'
import Globe3D from './components/Hero'
import { Routes, Route } from 'react-router-dom'
import Explore from './Explore'
import Cart from './Cart'
import { useState } from 'react'
import Login from './Login'

type Products = {
  id: number
  name: string
  price: number
}

type CartItem = Products & {
  qty: number
}

function App() {

  const [cart, setCart] = useState<CartItem[]>([])

  return (
    <Routes>
      <Route path="/" element={<Globe3D />}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/explore" element={<Explore cart={cart} setCart={setCart}/>}/>
      <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>}/>
    </Routes>
  )
}

export default App