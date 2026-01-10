import React, { useState,useRef } from 'react'
import "./Counter.css"
const Counter = () => {
  const [value, setcount]=useState(0)
  const userref=useRef(null)
  console.log(value)
  const Increment=()=>{
    setcount(value+1)
  }
  const decrement=()=>{
    setcount(value-1)
  }

  const reset=()=>{
    setcount(0)
  }

  const Multiple=(values)=>{
    setcount(value*values)
  }

  const onclickref=()=>{
    alert("ypou enter:",`${userref.current.value}`)
  }
  return (
    <div className='counter'>
      <h2>Counter App</h2>
      <div className='parent'>
        <h2 className='count'>{value}</h2>
        <div className='button-cont'>
            <button className='btn-inc' onClick={Increment}>Increment</button>
            <button className='btn-dec'disabled={value==0} onClick={decrement}>Decrement</button>
            {/* disabled={value==0} if value is 0 disable is true and onclick funt is get disable othervise it is false and event is working */}
            <button className='btn-mul'onClick={()=>Multiple(4)}>Multiply by value</button>
            <button className='btn-res' onClick={reset}>Reset</button>
        </div>
      </div>
      <input type="text" ref={userref} placeholder='useref' />
      <button className='btn-res' onClick={onclickref}>refer</button>
    </div>
  )
}

export default Counter
