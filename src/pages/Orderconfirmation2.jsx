import React from 'react'
import { useLocation } from 'react-router-dom'
import {jsPDF} from 'jspdf'
import './Orderconfirmation.css'

const Orderconfirmation2 = () =>
     {
        const location=useLocation()
        const {billingdetails,paymentmode}=location.state
        const doc=new jsPDF()
        const {
             carttotal,
            shippingfee,
               discount,
              totalpayable,
             promocode,
               address
        }=billingdetails
  const orderid=Math.floor(Math.random()*100000000)
  function downloadbill()
  {  
    const doc=new jsPDF()
    doc.setFontSize(20)
    doc.text("Order Confirmed",20,20) 
    doc.text(`Order Id:${orderid}`, 20,40)
      doc.text(`Cart Total:${carttotal}`, 20,60)
        doc.text(`Shipping Fee:${shippingfee.toFixed(2)}`,20,80)
        doc.save('Invoice')
  }
  return (
    <>
    <div className='order-container'>
        <div className='success-icon'>✅</div>

    
     <h2>Order Confirmed</h2>
     <p className="order-id"> <strong> Order Id:{orderid}</strong></p>
     <p>Cart Total:<strong>{carttotal}</strong></p>
      <p>shipping Fee:<strong>{shippingfee.toFixed(2)}</strong></p>
       <p>Discount:<strong>{discount.toFixed(2)}</strong></p>
        <p>Promocode:<strong>{promocode}</strong></p>
         <p>Total Payable:<strong>{totalpayable.toFixed(2)}</strong></p>
          <p>payment Mode:<strong>{paymentmode}</strong></p>
           <p>Shipping Address:<strong>{address}</strong></p>
           <div>
            <button  className="download-btn" onClick={downloadbill}>Download Invoice</button>
           </div>
           </div>
    </>
  )
}

export default Orderconfirmation2
