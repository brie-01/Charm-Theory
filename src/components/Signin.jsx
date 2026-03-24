import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
  // declare state variables
  const[email,setEmail]= useState("")
  const[password,setPassword]=useState("")

  // status messages
  const[loading,setloading]=useState("")
  const[error,seterror]=useState("")
  const[success,setsuccess]=useState("")

  // navigation
  const navigate =useNavigate()

// function to signin
  const handleSignin= async(e)=>{
    e.preventDefault()
    setloading("Please wait...")
    try {
      // retrieving user details
      const formData = new FormData();
      formData.append("email",email)
      formData.append("password",password)

      // adding base url
      const response = await axios.post("https://britneyoryx.alwaysdata.net/api/signin",formData);
      if(response.data.user){
        setsuccess(response.data.message)
        setloading("")
        localStorage.setItem("user",JSON.stringify(response.data.user))
        navigate("/")
      }else{
        seterror(response.data.message)
        setloading("")
      }

    } catch (error) {
      seterror(error.message)
    }
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6  m-2 p-4'>
        <h1 className='text-dark'>Sign in</h1>

        {/* binding variables */}
        {loading} <br/>
        {error}<br/>
        {success}<br/>
      

        <form action=""onSubmit={handleSignin}>
          <input type="email" placeholder='Enter email' className='form-control'  onChange={(e)=>setEmail(e.target.value)}/><br/>
          <input type="password" placeholder='Enter password' className='form-control'onChange={(e)=>setPassword(e.target.value)}/><br/>
          <input type="Submit" value="Signin" className='btn btn-outline-dark' /><br />

          <Link to='/signup'>Don't have an account? Signup</Link>
        </form>
      </div>
    </div>
  )
}

export default Signin
