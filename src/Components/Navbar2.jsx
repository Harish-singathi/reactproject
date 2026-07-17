import React, { useContext } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import './Navbar.css'
import ProductContext from '../Contexts/ProductContext'

const Navbar2 = () => {
    const navi=useNavigate()
    function handleClick(value)
    {
        navi(value)
    }
    const {totalcartitem}=useContext(ProductContext)
  return (
    <ol className='navbar'>
           <li onClick={()=>handleClick("/")}>Home</li>
           <li onClick={()=>handleClick("/shop")}>Shopping</li>
           <li onClick={()=>handleClick("/rich")}>TextArea</li>
           <li onClick={()=>handleClick("/add")}>Add Product</li>
           <li id='cart-icon' onClick={()=>handleClick("/cart")}>Cart
            <span id= "timing">{totalcartitem()}</span>
           </li>
    </ol>
    
    
  )
}

export default Navbar2;
