import React from 'react'
import {plans} from './data'
import PriceCard from './priceCard'
export default function Price() {

  return (
    <div className='price-section'>
        <div className="container">
            <h2>Price Section </h2>
            <p>we have the best price for you and you can choose your plan</p>
            <div className="price-container">
                {plans.map((item) =>(<PriceCard key={item.id} data={item}/>))}
        </div>
    </div>
    </div>
  )
}
