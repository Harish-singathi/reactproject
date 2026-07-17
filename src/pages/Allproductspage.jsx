import React from 'react';
import './Allproductspage.css';
import productsx from '../data/allproducts';
import Product  from '../Components/Product'

import Filterbar from '../Components/Filterbar';
import  { useState } from 'react';
import Filterbycategorybar from '../Components/Filterbycategorybar';
import Filterbyprice from '../Components/Filterbyprice';
import Filterbyprice2 from '../Components/Filterbyprice2';
import Searchbar from '../Components/Searchbar';

const Allproductspage= () =>
     {
        const [products,setProducts]=useState(productsx)
        const [buproducts,setbuProducts]=useState(productsx)
        const productcategories=buproducts.map(
            (prod)=>prod.category
        )
        console.log(productcategories);

        const uniquecategories=new Set(productcategories)
        console.log(uniquecategories);
         
        const allcategories=[...uniquecategories,'ALL']
        console.log(allcategories);
         
        function filterbycategory(userselectedcategory)
        {
            if(userselectedcategory==='ALL')
            {
                setProducts(buproducts)
            }
            else
            {
            //console.log(userselectedcategory);
            const filterproducts=buproducts.filter((prod)=>prod.category===userselectedcategory)
            console.log(filterproducts);
            setProducts(filterproducts);
        }
    }
        function filterbyprice(baseprice)
        {
        const filterproducts=buproducts.filter((prod)=>prod.price<=baseprice)
            
            setProducts(filterproducts);
        }
        function filterbypricenew(event)
        {             
           console.log(event.target.value)
           const filterproducts=buproducts.filter((prod)=>prod.price<=event.target.value)
           setProducts(filterproducts)
        }
        function searchproduct(event)
        {
            let searchtext=event.target.value;
            console.log(searchtext)
             const searchproduct=buproducts.filter(
                (prod)=>prod.title.toLowerCase().includes(searchtext.toLowerCase()) || 
                prod.description.toLowerCase().includes(searchtext.toLowerCase()))
                
             
              setProducts(searchproduct)
        }
    


    return (
        <>
        <Filterbycategorybar categories={allcategories} handleClick={filterbycategory}/>
       {/* <Filterbyprice handleClick={filterbyprice}/>*/}
       <Filterbyprice2 handleChange={filterbypricenew}/>
       <Searchbar handleChange={searchproduct}/>
        <div className="container py-5">
            <div className="row g-4">
                {products.map((product, index) => {
                 return <Product key={index} product={product}/>
                })}
            </div>
        </div>
        </>
    );
};

export default  Allproductspage;