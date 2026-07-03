import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder'
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import Footer from './Components/Footer/Footer'
import LoginPop from './Components/LoginPop/LoginPop'
// import ExploreMenu from './Components/ExploreMenu/ExploreMenu'
import FoodDisplay from './Components/FoodDisplay/FoodDisplay'
// import FoodDisplay from './Components/FoodDisplay/FoodDisplay'
// import FoodItem from './Components/FoodItem/FoodItem'
// import FoodDisplay from './Components/FoodDisplay/FoodDisplay'
import About from './About/About'
import Privacy from './Privacy/Privacy'

const App = () => {
  const[showLogin,setShowLogin] = useState(false);
    const [menu, setMenu] = useState("");

    

  return (
    <>
    {showLogin?<LoginPop setShowLogin={setShowLogin}/>:<></>}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/cart' element={<Cart/>}/>
          <Route path='/order' element={<PlaceOrder/>}/>
                <Route path="/FoodDisplay" element={<FoodDisplay/>} />
               <Route path="/about" element={<About />} />
                 <Route path="/privacy" element={<Privacy />} />
               
      </Routes>
     
      
    </div>
    <Footer/>
    </>
  )
}

export default App
