import React, { useContext } from 'react'
import { useState } from 'react'
import {useLocation, useNavigate} from 'react-router-dom'
 
import './Makepayment.css'
import ProductContext from '../Contexts/ProductContext'

const Makepayment1 = () => {
  const navigate=useNavigate()
  const location=useLocation()
  const billingdetails=location.state
  const {emptythecart}=useContext(ProductContext)
  const[paymentmode,setPaymentmode]=useState("credit-card")
    const[carddetails,setCarddetails]=useState({cardnumber:""
      ,expirydate:"",
      cvv:""
    })
  function handlepaymentchange(event)
  {
    setPaymentmode(event.target.value)
  }
  function   populatecarddetails(event)
  {
    const{name,value}=event.target
    setCarddetails(prev=>(
      
        {...prev,[name]:value}
      
    ))
  } 
  function proceedtopayment()
  {
    if((paymentmode==="credit-card" || paymentmode==="debit-card"))
    {
      if(carddetails.cardnumber==="" || carddetails.expirydate==="" || carddetails.cvv==="")
      {
        alert('Please enter the valid data!....')
        return
      }
    }
    emptythecart()
     navigate("/proceed",
        {
            state:{
                billingdetails,
                paymentmode
            }
        }
     )
  }
  return (
     <div className="payment-page">
    <div className="payment-frame">
    
    <div className='payment-container'> 
      <h1> Payment Page</h1>
      <div className='payment-methods-box'>
        <h2>Select Payment Methods</h2>
        <div className='payment-option'>
          <label htmlFor='credit-method'>💳 Credit Card</label>
          <input
           type='radio'
          name='payment-method'
          id='credit-method'
          value='credit-card' 
          onChange={handlepaymentchange}
          checked={paymentmode === "credit-card"}/>
        </div>
        <div className="payment-option" >
          <label htmlFor='debit-method'>🏦 Debit Card</label>
          <input type='radio'
          name='payment-method'
          id='debit-method'
          value='debit-card' 
         onChange={handlepaymentchange}
          checked={paymentmode === "debit-card"}/>
        </div>
        <div className="payment-option">
          <label htmlFor='cash-delivery'>  🚚 Cash On Delivery</label>
          <input type='radio'
          name='payment-method'
          id='cash-delivery'
          value='cash' 
          onChange={handlepaymentchange}
          checked={paymentmode === "cash"}/>
        </div>
        {
         (paymentmode==="credit-card" || paymentmode==="debit-card")&&
         (
          <div className='card-details'>
            <h4>Card Details</h4>
            <div>
           
        <label htmlFor='card-number'>Card Number</label>
        <input
         type="number"
         id="card-number"
         name="cardnumber"
         value={carddetails.cardnumber}
         onChange={populatecarddetails}
         placeholder='1234 5678 9898'
        />
           
            </div>

            <div>
           
        <label htmlFor='expiry-date'>Expire Date</label>
        <input
         type="text"
         id="expiry-date"
         name="expirydate"
         value={carddetails.expirydate}
         onChange={populatecarddetails}
         placeholder='MM/YY'
        /></div>

         <div>
       <label htmlFor='cvv-number'>CVV Number</label>
        <input
         type="text"
         id="cvv-number"
         name="cvv"
         value={carddetails.cvv}
         onChange={populatecarddetails}
         placeholder='enter cvv number '
        /> </div>

          </div>
         )
         }
      </div>
      <div>
        <button onClick={proceedtopayment} className="btn btn-primary w-100 mt-3">
                        Proceed To Payment
                    </button>
      </div>
    </div>
    </div>
    </div>
  )
}

export default Makepayment1
