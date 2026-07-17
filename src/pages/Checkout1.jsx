import React, { useContext, useState } from 'react'
import './Checkout.css'
import ProductContext from '../Contexts/ProductContext'
import { useNavigate } from 'react-router-dom'

const Checkout1 = () => {

    const navigate = useNavigate()

    const { products, cartitems } = useContext(ProductContext)

    const [promocode, setPromocode] = useState("")
    const [isPromoApplied, setIsPromoApplied] = useState(false)
    const [discount, setDiscount] = useState(0)
    const [address, setAddress] = useState("")

    function calculatetotal() {
        return products.reduce((total, prod) => {
            const quantity = cartitems[prod.id] || 0
            return total + (prod.price * quantity)
        }, 0)
    }

    const carttotal = calculatetotal()
    const shippingfee = carttotal * 0.05
    const totalpayable = carttotal + shippingfee

    function proceedtopayment() {
        if (address.trim() !== "") {
            navigate("/payment",
                {
                    state:{
                        carttotal,
                        shippingfee,
                        discount,
                        totalpayable:isPromoApplied?totalpayable-discount:totalpayable,
                        promocode:isPromoApplied?promocode:'NA',
                        address
                    }
                }

            )
        }
        else {
            alert("Please enter shipping address")
        }
    }

    function handlepromoOnChange(event) {
        setPromocode(event.target.value)
    }

    function applypromocode() {

        if (promocode === "EXL10") {
            setIsPromoApplied(true)
            setDiscount(carttotal * 0.10)
            alert("🎉 Promo code applied successfully!")
        }
        else {
            alert(`${promocode} is not a valid promo code`)
        }
    }

    function populateaddress(event) {
        setAddress(event.target.value)
    }

    return (

        <div className="checkout-container">

            <div className="checkout-card">

                <div className="checkout-header">
                    <h1>🛒 Checkout Summary</h1>
                </div>

                <div className="summary-section">

                    {!isPromoApplied ? (

                        <div className="summary-row">
                            <p><strong>Cart Total Amount</strong></p>
                            <p>₹ {carttotal.toFixed(2)}</p>
                        </div>

                    ) : (

                        <div className="summary-row">
                            <p><strong>Cart Total Amount</strong></p>
                            <p>₹ {(carttotal - discount).toFixed(2)}</p>
                        </div>

                    )}

                    <div className="summary-row">
                        <p><strong>Shipping Fee</strong></p>
                        <p>₹ {shippingfee.toFixed(2)}</p>
                    </div>

                    {!isPromoApplied ? (

                        <div className="total-row">
                            <p>Total Payable</p>
                            <p>₹ {totalpayable.toFixed(2)}</p>
                        </div>

                    ) : (

                        <div className="total-row">
                            <p>Total Payable</p>
                            <p>₹ {(totalpayable - discount).toFixed(2)}</p>
                        </div>

                    )}

                    {/* Coupon Section */}

                    <div className="coupon-box">

                        <h4>🎟️ Have a Coupon?</h4>

                        <div className="coupon-input">

                            <input
                                type="text"
                                placeholder="Enter Promo Code"
                                value={promocode}
                                onChange={handlepromoOnChange}
                            />

                            <button onClick={applypromocode}>
                                Apply
                            </button>

                        </div>

                    </div>

                    {/* Address Section */}

                    <div className="address-box">

                        <h2>📍 Shipping Address</h2>

                        <textarea
                            name="address"
                            value={address}
                            onChange={populateaddress}
                            placeholder="Enter your complete shipping address"
                            rows="5"
                        />

                    </div>

                    {/* Proceed Button */}

                    <button
                        onClick={proceedtopayment}
                        className="checkout-btn"
                    >
                        Continue To Payment →
                    </button>

                </div>

            </div>

        </div>
    )
}

export default Checkout1