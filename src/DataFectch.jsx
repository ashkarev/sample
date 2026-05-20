import React, { useRef, useState } from 'react'

const DataFectch = () => {
  const inputRef=useRef()
  const[data,setData]=useState('')


const ondata=async()=>{
 const author=inputRef.current.value

  const apires=await fetch(`https://dummyjson.com/quotes?limit=200`)
  const result=await apires.json()
  console.log(result.quotes)
  
const filt=result.quotes.find((ele)=>ele.author.includes(author))
// setData(result.autho)
setData(filt)
}


  return (
    <>

    <div className='d-flex  justify-content-center gap-2'>
      <input ref={inputRef} className='form-control w-25 ' type="text" placeholder='enter city' />
      <button onClick={ondata} className='btn btn-warning'>click</button>

    
     
    </div>
     {
      data?(
        <p>{data.quote}</p>
      ):(
        <p>Nodata</p>
      )
     }
      
    </>
  )
}

export default DataFectch
