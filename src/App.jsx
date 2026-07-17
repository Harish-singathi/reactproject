import React from 'react'
import Showallproducts from './Components/Showallproducts'
import Showallproducts2 from './Components/showallproducts2'
import Showallproducts3 from './Components/showallproducts3'
import Allproductspage from './pages/Allproductspage'
import Richtextbox2 from './pages/Richtextbox2'
import Allproductspage1 from './pages/Allproductspage1'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Navbar from './Components/Navbar'
import Landingpage from './pages/Landingpage'
import Navbar2 from './Components/Navbar2'
import SingleProduct from './pages/Singleproduct'
import Allproductspage2 from './pages/Allproductspage2'
import Singleproduct2 from './pages/Singleproduct2'
import Shoppingcart from './pages/Shoppingcart'
import Checkout from './pages/Checkout'
import Makepayment from './pages/Makepayment'
import Orderconfirmation from './pages/Orderconfirmation'
import Checkout1 from './pages/Checkout1'
import Makepayment1 from './pages/Makepayment1'
import Orderconfirmation1 from './pages/Orderconfirmation1'
import Checkout2 from './pages/Checkout2'
import Makepayment2 from './pages/Makepayment2'
import Orderconfirmation3 from './pages/Orderconfirmation3'
import Addproducts from './pages/Addproducts'
function App() {
  return (
  
  <Router>
    <Navbar2/>
    <Routes>
     <Route path="/" element={<Landingpage/>}/>
     <Route path="/shop" element={<Allproductspage2/>}/>
     <Route path="/rich" element={<Richtextbox2/>}/>
     <Route path="/single/:prodid" element={<Singleproduct2/>}/>
      <Route path="/cart" element={<Shoppingcart/>}/>
       <Route path="/checkout" element={<Checkout2/>}/>
    <Route path="/payment" element={<Makepayment2/>}/>
    <Route path="/proceed"  element={<Orderconfirmation3/>}/>
    <Route path="/add"  element={<Addproducts/>}/>
    
    
    
    
      
    </Routes>
  </Router>
 
    
  )
}

export default App
