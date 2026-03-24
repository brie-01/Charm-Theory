import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

// declaring state variables
const[username,setUsername]=useState("")
const[email,setEmail]=useState("")
const[phone,setPhone]=useState("")
const[password,setPassword]=useState("")


// status messages
const[loading,setloading]=useState("")
const[error,seterror]=useState("")
const[success,setsuccess]=useState("")

// funtion to Signup
const submitSignupDetails =async(e)=>{
  e.preventDefault()
  setloading("Please wait...")
  try {
    const formData = new FormData ();
    formData.append("username",username);
    formData.append("email",email);
    formData.append("phone",phone);
    formData.append("password",password);

    // adding base url
    const response = await axios.post("https://britneyoryx.alwaysdata.net/api/signup",formData);
    setsuccess(response.data.success)
    setloading("")

    // reset values
    setPhone("")
    setEmail("")
    setPassword("")
    setUsername("")
  } catch (error) {
    seterror(error.message)
  }
}


  return (
    <div id='formimage'>
    <div className='row justify-content-center'>
      <div className='col-md-6  m-2 p-4'>
        <h1 className='text-dark'>Signup</h1>
        {/* binding variables */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>



        {/* signup form */}
        <form onSubmit={submitSignupDetails}>
          <input type="text"placeholder='Enter username' className='form-control' onChange={(e)=>setUsername(e.target.value)}/><br/>
          <input type="text" placeholder='Enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br/>
          <input type='tel' placeholder='Enter phone number' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br/>
          <input type="password" placeholder='Enter password' className='form-control'  onChange={(e)=>setPassword(e.target.value)}/><br />
          <input type="Submit" value="Sign up" className='btn btn-dark'/><br/>

          {/* Incase someone has an account */}
          <Link to= './signin'>Already have an account? Signin</Link>

        </form>
      </div>
    </div>
    </div>
  )
}

export default Signup
