import React from 'react'

const Searchbar=({handleChange})=>
     {
  return(
    <>
    <input type='text' onChange={handleChange}/>
    </>
  )
}

export default Searchbar
