import React from 'react'

const Category = ({data = [] , category}) => {
  return (
     <>
     
   <div className='w-[20%] '>
      <h1 className='text-2xl mb-10 font-bold'>Category</h1> 
      <ul>
         {
            data.map((elem,idx)=>{
               return(
                 <li onClick={()=>{category(elem.name)}} key={idx} className='text-lg cursor-pointer p-2 hover:bg-teal-600 hover:text-white rounded-lg transition-all duration-300 shadow-md mb-4'>{elem.name}</li>
               )
            })
         }
         
      </ul>
   </div>
   </>
  )
}

export default Category