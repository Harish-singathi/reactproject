import React, { useContext } from 'react'
import { useLocation } from 'react-router-dom'
import {jsPDF} from 'jspdf'
import './Orderconfirmation.css'
import ProductContext from '../Contexts/ProductContext'

const Orderconfirmation3 = () =>
     {
        const {billdetails,paymentMode}=useContext(ProductContext)
        const doc=new jsPDF()
        const {
             carttotal,
            shippingfee,
               discount,
              totalpayable,
             promocode,
               address
        }=billdetails
  const orderid=Math.floor(Math.random()*100000000)
  function downloadbill()
  {  
    const doc=new jsPDF()
    doc.setFontSize(20)
    doc.text("Order Confirmed",20,20) 
    doc.text(`Order Id:${orderid}`, 20,40)
      doc.text(`Cart Total:${carttotal.toFixed(2)}`, 20,60)
        doc.text(`Shipping Fee:${shippingfee.toFixed(2)}`,20,80)
        doc.text(`Discount: ₹${discount.toFixed(2)}`, 20, 100);
      doc.text(`Total Payable: ₹${totalpayable.toFixed(2)}`, 20, 120);
        doc.save('Invoice')
  }
  return (
    <>
    <div className='order-page'>
    <div className='order-container'>
        <div className='success-icon'>✅</div>

    
     <h2>Order Confirmed</h2>
     <p className="order-id"> <strong> Order Id:{orderid}</strong></p>
     <p>Cart Total:<strong>{carttotal.toFixed(2)}</strong></p>
      <p>shipping Fee:<strong>{shippingfee.toFixed(2)}</strong></p>
       <p>Discount:<strong>{discount.toFixed(2)}</strong></p>
        <p>Promocode:<strong>{promocode}</strong></p>
         <p>Total Payable:<strong>{totalpayable.toFixed(2)}</strong></p>
          <p>payment Mode:<strong>{paymentMode}</strong></p>
           <p>Shipping Address:<strong>{address}</strong></p>
           <div>
            <button  className="download-btn" onClick={downloadbill}>Download Invoice</button>
           </div>
           </div>
           </div>
    </>
  )
}

export default Orderconfirmation3
