import React from 'react'
import './Richtextbox.css'
import { useState } from 'react'

import Button from '../Components/Button'


const Richtextbox2 = () => 
  {
    let [text,setText]=useState("")
    let [previewtext,setPreviewText]=useState("")
    function analyzetext(event)
    {
      setText(event.target.value)
      setPreviewText(event.target.value)
      
    }
    function converttoupper()
    {
      setPreviewText(text.toUpperCase())
    }
    function cleardata()
    {
      setText("")
        setPreviewText("")
      
    }
     function copyText()
    {
        navigator.clipboard.writeText(text)
    }
  return (
    <>
    <div className="Parentcontainer">
    <div className='leftsection'>
      <textarea rows="20" cols="40" onChange={analyzetext} value={text}></textarea>
    
    </div>
    <div className='rightsection'>
            <h3>Preview</h3>
            <p>{previewtext}</p>
            <div>
              < Button handleClick={converttoupper}text="uppercase" />
                <Button handleClick={()=>setPreviewText(text.toLowerCase())} text="Lower Case" />
                < Button handleClick={cleardata}text="Clear" />
                   <Button handleClick={copyText} text="Copy" /> 
            </div>
            <div>
              <p>Character Count {text?<span>{text.length}</span>:<span>0</span>}</p>
              <p>word Count {text?<span>{text.split(" ").length}</span>:<span>0</span>}</p>
              <p>Reading Time{text ?<span>{text.split("").length/200}</span>:0} minutes</p>
            </div>
    </div>
    </div>
    </>
  ) 
}

export default Richtextbox2
