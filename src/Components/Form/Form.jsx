import React, { useState } from 'react'
import "./Form.css"
const Form = () => {

    const [userdata,setuserdata]=useState(JSON.parse(localStorage.getItem("userdata"))||{})
    const[formdata,setformdata]=useState({
        name:"",
        phnumber:"",
    })
    // console.log(formdata)
    const handlechange=(e)=>{
        const{name,value}=e.target;
        console.log(name,value)
        let user={
            ...formdata,
            [name]:value,
        }
        setformdata(user)
    }
    const handlesubmit=(e)=>{
        console.log("bhbshbhx")
        e.preventDefault();//it will remove the defalt behaviour of form
        localStorage.setItem("userdata",JSON.stringify(formdata))
        setuserdata(formdata)
        alert(JSON.stringify(formdata))
        // whenever we use form type and submit button we use e event
    }

    

  return (

    <div className='parentform'>
      <p>Form :</p>
      <form className="form" onSubmit={handlesubmit}>
        <input className='name' type="text" name='name' placeholder='Name'onChange={handlechange}/>
        <input className='number' type="number" name='phnumber' placeholder='Number'onChange={handlechange}/>
        <input className='but'  type="Submit" />
      </form>
      <p>Name:{userdata?.name}</p>
    </div>
  )
}

export default Form
