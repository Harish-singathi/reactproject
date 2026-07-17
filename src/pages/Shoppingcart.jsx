import React from 'react'
import './Shoppingcart.css'
import ProductContext from '../Contexts/ProductContext'
import  { useContext } from 'react'
import { useNavigate } from 'react-router-dom'

const Shoppingcart = () =>
     {
        const {products,cartitems,removefromcart,addtocart}=useContext(ProductContext)
        const navigate=useNavigate()
        function proceedtocheckout()
        {
          navigate("/checkout")
        }
  return (
    <>
      <table>
        <thead>
            <tr>
                <th>Product Title</th>
                <th>Product Image</th>
                <th>Quantity </th>
                <th>Unit Price</th>
                <th> Total Price</th>
                <th>Add Qty</th>
                <th>Remove Qty</th>
            </tr>
        </thead>
        
            
  <tbody>
          {products
            .filter((prod) => cartitems[prod.id] > 0)
            .map((prod) => (
              <tr key={prod.id}>
                <td>{prod.title}</td>
                <td>
                  <img src={prod.image} alt={prod.title} width="50" />
                </td>
                <td>{cartitems[prod.id]}</td>
                <td>{prod.price}</td>
                <td>₹{cartitems[prod.id] * prod.price}</td>
               
                  <td>
                <button className="btn btn-dark w-100 mt-auto" 
                                     onClick={()=>addtocart(prod.id)}>
                                        ADD</button>
                  </td>
                   <td>
                <button className="btn btn-dark w-100 mt-auto" 
                                     onClick={()=>removefromcart(prod.id)}>
                                        Remove</button>
                  </td>
              </tr>
            ))}  
        </tbody>
      </table>
      <button onClick={proceedtocheckout}> Proceed To CheckOut</button>
    </>
  )
}



export default Shoppingcart
