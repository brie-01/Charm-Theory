import axios from 'axios';
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addjewellery = () => {

  // declarind state variables
  const[product_name,setProductName]= useState('');
  const[product_description,setProductDescription]= useState('');
  const[product_cost,setProductCost]= useState('');
  const[product_photo,setProductPhoto]= useState('');

  // status messages
  const[loading,setloading]=useState("")
  const[error,seterror]=useState("")
  const[success,setsuccess]=useState("")

  // function to add product
  const handleSubmit = async (e)=>{
    e.preventDefault();
    setloading("Please wait...")
    try {
      // retrieve product details
      const formData = new FormData();
      formData.append("product_name",product_name)
      formData.append("product_description",product_description)
      formData.append("product_cost",product_cost)
      formData.append("product_photo",product_photo)

      // posting data to base url
      const response = await axios.post("https://britneyoryx.alwaysdata.net/api/add_product",formData)
      setloading("")
      setsuccess(response.data.success)
    } catch (error) {
      seterror(error.message)
    }
  }
  return (
    <div id='formimage'>
      <div className='row justify-content-center'>
        <nav>
          <Link to="/" className= "btn btn-dark">GET ALL PRODUCTS</Link>
        </nav>
        {error}
        {success}
        {loading}
      <div className='col-md-6 m-2 p-4'>
        <h1 className='text-dark'>Add Jewellery</h1>
      
      <form onSubmit={handleSubmit}>
       <input
          type="text"
          placeholder='Enter product name'
          className='form-control'
          value={product_name}
          onChange={(e)=>setProductName(e.target.value)}
          required/>
        <br/>
          <textarea 
          placeholder='Enter product description' 
          className='form-control'
          value={product_description}
          onChange={(e)=>setProductDescription(e.target.value)}
          required>
          </textarea>
          <br/>
          <input
          type='number' 
          placeholder='Enter product cost' 
          className='form-control'
          value={product_cost}
          onChange={(e)=>setProductCost(e.target.value)}
          required/>
          <br/>
          <input 
          type="file"
           placeholder='Enter product image' 
           className='form-control'
           accept="image/*"
           onChange={(e)=>setProductPhoto(e.target.files[0])}
           required/>
           <br/>
          <input 
          type="submit"
           value="Add product" 
           className='btn btn-outline-dark'/>
           <br/>
 
      </form>
      </div>
      </div>
    </div>
    
  )
}

export default Addjewellery
