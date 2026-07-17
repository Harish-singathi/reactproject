import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ProductContext from './ProductContext'
function Productcontextprovider({children}) 
 {
  function getdefaultcartitems()
   {
     return JSON.parse(localStorage.getItem("amazoncart")) || {}
   }
   const [products,setProducts]=useState([])
   const [cartitems,setcartitems]=useState(getdefaultcartitems())
   const [billdetails,setbilldetails]=useState({})
   const[paymentMode,setPaymentMode]=useState("")
   
   function addtocart(prodid)
   {
     setcartitems(prev=>({...prev,[prodid]:(prev[prodid] || 0)+1}))
   }
   function removefromcart(prodid)
   {
    setcartitems(
      prev=>{
        const newcart={...prev}
        if(newcart[prodid] >0)
           newcart[prodid]-=1
           return newcart
      }

    )
   }
   function emptythecart()
   {
    
   }
   function totalcartitem()
   {
    let sum=0 
    
    for( let key in cartitems)
    {
      if(cartitems[key]>0)
      {
        sum+=cartitems[key]
      }
    }
    return sum
   }

   useEffect(
    ()=>
    {
        localStorage.setItem("amazoncart",JSON.stringify(cartitems))
    },[cartitems]
   )
   useEffect(
    ()=>
   {
    loadData();

   },[]
   )

   async function loadData() {
        try {
           const apiproducts = await axios.get("https://fakestoreapi.com/products")
           // const apiproducts = await axios.get("http://localhost:8087/products/getAllProducts")
            console.log(apiproducts) //single object {header,status,ok, data}
            setProducts(apiproducts.data)
            
        }
        catch (error) {
            console.log(error)
        }
    }
  //  console.log("Provider Rendered");
//console.log(products);
   return     (
    <ProductContext.Provider value={{products,cartitems,addtocart,removefromcart,totalcartitem,emptythecart,billdetails,setbilldetails,paymentMode,setPaymentMode}}>
        {children}
    </ProductContext.Provider>
   )


}


export default Productcontextprovider
