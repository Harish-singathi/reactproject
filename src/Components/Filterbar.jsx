import React from 'react'
import './Filterbar.css'

const Filterbar=({categories,handleClick})=> {
  return (
    <ul>
    {categories.map(
        (cat,index)=>
    <li keys={index} onClick={()=>handleClick(cat)}>{cat}</li>)}
  
  </ul>
  )
}

export default Filterbar