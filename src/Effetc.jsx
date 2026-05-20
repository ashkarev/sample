import React, { useEffect, useState } from 'react'

const Effetc = () => {
    const data={

        kollam:"ashkar",
        Tvm:'lum',
        thalassery:'nan'
        }
const [change,setChange]=useState('')
const [capp,setCapp]=useState('')

const [text,setText]=useState(true)

useEffect(()=>{
    setTimeout(()=>{
    setText(false)
    },2000)
   
capp
},[change])

  return (
    <>
   {
    text?(  <img src="https://media.tenor.com/UnFx-k_lSckAAAAM/amalie-steiness.gif" alt="" />):(
        <>
 <select onChange={(e)=>{setChange(e.target.value);setCapp(data[e.target.value])}}  name="" id="">
        <option value="kollam">kollam</option>
        <option value="Tvm">TVM</option>
        <option value="thalassery">Thalassery</option>

    </select>
    <h1>{text}</h1>
    <h1>the plaece is : {change}</h1>
    <h2  >them: {capp}</h2>
    
    
    </>
    )
   }

   
      
    </>
  )
}

export default Effetc
