import React from 'react'
import { useLocation } from 'react-router-dom'

const Orderconfirmation1 = () =>
     {
        const location=useLocation()
        const {billingdetails,paymentmode}=location.state
        const {
             carttotal,
            shippingfee,
               discount,
              totalpayable,
             promocode,
               address
        }=billingdetails
  const orderid=Math.floor(Math.random()*100000000)
  return (
    <>
     <h2>Order Confirmed</h2>
     <p>Your Order has been placed successfully....!<strong> Order Id:{orderid}</strong></p>
     <p>Cart Total:<strong>{carttotal}</strong></p>
      <p>shipping Fee:<strong>{shippingfee.toFixed(2)}</strong></p>
       <p>Discount:<strong>{discount.toFixed(2)}</strong></p>
        <p>Promocode:<strong>{promocode}</strong></p>
         <p>Total Payable:<strong>{totalpayable.toFixed(2)}</strong></p>
          <p>payment Mode:<strong>{paymentmode}</strong></p>
           <p>Shipping Address:<strong>{address}</strong></p>
    </>
  )
}

export default Orderconfirmation1
