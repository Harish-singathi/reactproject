import React from 'react'

const Filterbyprice2= ({handleChange}) => {
  
  return (
    <>
<label htmlFor="range2" className="form-label">Example range</label>
<input type="range" className="form-range" min="10" max="1000" id="range2"  onChange={handleChange}></input>
</>
  )
}

export default Filterbyprice2
