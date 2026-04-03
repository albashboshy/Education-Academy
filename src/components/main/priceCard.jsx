import React from 'react'
import { FaCheck } from "react-icons/fa6";
export default function PriceCard({data}) {

  return (
    <div className='price-card' id='price'>
        <h2 className='tit'>{data.name}</h2>
            <div className="info" >
                <p className="price">{data.price}</p>
                <div className="info-container">
                    <p>per student <br/>
                    per month
                    </p>
                </div>
            </div>
        <ul className='features'>
            {data.features.map((item,index) =>(<li key={index}> <span> <FaCheck /></span>{item}</li>))}
        </ul>
        <button className='btn-price'>choose plan</button>
    </div>
  )
}
