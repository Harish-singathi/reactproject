import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react';
import { useEffect } from 'react';
import Product from '../Components/Product'
import axios from 'axios'
import Breadcrum from '../Components/Breadcrum';
import ProductContext from '../Contexts/ProductContext';

const Singleproduct2 = () => {
    const {prodid}=useParams();


    const {products}=useContext(ProductContext)
    const [product,setProduct]=useState(null)
useEffect(()=>

    {
      const singleproduct=products.find((prod)=>prod.id===Number(prodid)
    )  
       setProduct(singleproduct)
},[prodid])

   
  return (
    <>

    {product ?
    <>
    <Breadcrum product={product}/>
     <Product  product={product}/>
     </>
     :<h1>Fetching Product Info...</h1>}
    </>
  )
}

export default Singleproduct2
