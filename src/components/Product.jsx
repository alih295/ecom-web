import React from 'react'

const Product = ({ product }) => {
   return (
      <>
         <div className='w-[80%] '>
            <h1 className='text-center text-2xl font-bold'>our product</h1> <br />
            <ul className='flex items-start flex-wrap justify-start gap-10'>

               {
                  product.map((elem, idx) => {
                     return (
                        <li key={idx} className='w-[200px] text-center rounded-lg h-[300px] shadow-lg  p-4'>
                           <img className='w-[200px]' src={elem.thumbnail} />
                           <h1>
                              {elem.title}
                           </h1>
                           <h3 className='text-lg font-semibold text-red-600'>{elem.price}</h3>
                        </li>
                     )
                  })
               }



            </ul>

         </div>
      </>
   )
}

export default Product