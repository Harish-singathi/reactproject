import React from 'react'
import './Breadcrum.css'
import { Link } from 'react-router-dom'

const Breadcrum=({product}) =>
    {
        let arrowimg='/myimages/Arrow.png'
  return (
    <>
       <Link to='/'>HOME</Link>
      <img className='arrow-img' src={arrowimg} height={25} width={25}/>
      
       <Link to='/shop'>SHOP</Link>
      <img className='arrow-img' src={arrowimg} height={25} width={25}/>
      {product.category}
       <img className='arrow-img' src={arrowimg} height={25} width={25}/>
       {product.title}
    </>
  )
}

export default Breadcrum
