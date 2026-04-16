import React, { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext'
import Card from "../componets/common/TempCard";
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/getProduct';


const FoodHealth = () => {
   const  products = useSelector((state) => state.products.items)
     const dispatch = useDispatch()
    
     useEffect(() => {
        dispatch(fetchProducts())
     },[dispatch])
  
      const healthFilter = products.filter((item) => {
          let matchHealth = ["Protein Powder"].includes(item.title)
  
          return matchHealth
      })
      

  return (
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5 mx-2 p-4 mt-15 md:mt-0">
            {healthFilter.length > 0 ? (
                healthFilter.map((elem) => (
                    <Card
                        key={elem.id}
                        id={elem.id}
                        image={elem.images[0]}
                        title={elem.title}
                        price={elem.price}
                    />
                ))
            ) : (
                <h2 className="text-xl mt-10 text-gray-500">
                    No products found 😢
                </h2>
            )}
        </div>
  )
}

export default FoodHealth