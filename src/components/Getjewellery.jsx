import axios from 'axios'
import React, { useEffect, useState } from 'react'
import image from "../logo.svg"
import { useNavigate } from 'react-router-dom'

const Getjewellery = () => {
  // declaring state variables
  const[products,setProducts] =useState([])
  const[loading,setLoading] =useState("")
  const[error,setError] =useState("")
  // navigation
  const navigate =useNavigate()

  // image url
  const img_url ="https://britneyoryx.alwaysdata.net/static/images/"

  // function to retrieve products
  const getProducts =async()=>{
    setLoading("Please wait as we retrieve products...")
    try {
      const response = await axios.get("https://britneyoryx.alwaysdata.net/api/get_product_details")
      setProducts(response.data)
      setLoading("")
    } catch (error) {
      setError(error.message)
    }
  }


  // using useEffect to automatically retrieve products from database
  useEffect(()=>{
    getProducts()
  },[]);
  return (
    <div className='row'>
      <h3 className='text-center'>Available jewellery</h3>
      {loading}
      {error}

    {/* products card design */}
    {products.map((product)=>(
    <div className='col-md-3 justify-content-center mb-4'>
      <div className='card shadow mt-2 p-4'>
        <img src={img_url + product.product_photo} alt={product.product_photo} className='product_img' />

        {/* product details */}
        <div className='card-body'>
          <h5 className='mt-2'>{product.product_name}</h5>
          <p className='text-muted'>{product.product_description}</p>
          <b className='text-warning'>Ksh {product.product_cost}</b>

          <button className='btn btn-dark mt-2 w-100' onClick={()=>navigate("/makepayment",{state:{product}})}>Purchase now</button>
        </div>
      </div>
    </div>
    ))}
    </div>
  )
}


export default Getjewellery
