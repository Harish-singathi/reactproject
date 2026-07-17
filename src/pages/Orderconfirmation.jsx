import React from 'react'

const Orderconfirmation = () => {
  const orderid=Math.floor(Math.random()*100000000)
  return (
    <>
     <h2>Order Confirmed</h2>
     <p>Your Order has been placed successfully....!<strong> Order Id:{orderid}</strong></p>
    </>
  )
}

export default Orderconfirmation
