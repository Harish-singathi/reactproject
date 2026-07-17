import React from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react';
import { useEffect } from 'react';
import Product from '../Components/Product'
import axios from 'axios'
import Breadcrum from '../Components/Breadcrum';

const Singleproduct = () => {
    const {prodid}=useParams();
    console.log(prodid)
    const [product,setProduct]=useState(null)
    useEffect(
        ()=>
        {
            loadsingleproduct()
        },[prodid]
    )
    async function loadsingleproduct()
    {
         try {
            const apiproducts = await axios.get(`https://fakestoreapi.com/products/${prodid}`)
            //const apiproducts = await axios.get("http://localhost:8087/products/getAllProducts")
            console.log(apiproducts) //single object {header,status,ok, data}
            setProduct(apiproducts.data)
            
        }
        catch (error) {
            console.log(error)
        }


    }
  return (
    <>

    {product ?
    <>
    <Breadcrum product={product}/>
     <Product  product={product}/>
     </>
     :<h1>Loading</h1>}
    </>
  )
}

export default Singleproduct
