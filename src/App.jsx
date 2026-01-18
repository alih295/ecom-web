import React, { useEffect, useState } from 'react'
import Product from './components/Product'
import Category from './components/category'
import axios from 'axios'

const App = () => {
  const [pCategory, setPCategory] = useState([])
  const [product, setProduct] = useState([])
  const [category, setCategory] = useState('')




  let getProduct = async () => {
    let response = await axios.get('https://dummyjson.com/products')
    setProduct(response.data.products)
  }

  let getCategory = async () => {
    let response = await axios.get('https://dummyjson.com/products/categories')
    setPCategory(response.data)
  }

  useEffect(() => {
    getCategory()
    getProduct()

  }, [])


  useEffect(() => {
    if (category) {
    fetch(`https://dummyjson.com/products/category/${category}`)
    .then(response => response.json())
    .then(result=>{
      if(result.products.length !== 0){
        setProduct(result.products)
      }
      else{
        alert('no items in this category')
      }
      
    }
      
    )
     
    }

  }, [category])







  return (
    <>
      <div className='w-full p-10 h-screen gap-20 flex '>
        <Category category={setCategory} data={pCategory} />

        <Product product={product} />
      </div>

    </>
  )
}

export default App