import React from 'react'
import { FaStarHalfStroke } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { BsClock } from "react-icons/bs";
import { IoBookSharp } from "react-icons/io5";
import { FaLongArrowAltRight } from "react-icons/fa";



export default function Coursecard({data}) {
    
  return (
    <div className='coursecard'>
        <span className='sale'>sale</span>
        <img src={data.img} alt="img" />
        <div className="content">
            <div className="top-header">
                <p className='dep'>{data.department}</p>
                <p className='rating'> Rating:  {data.rating > 4.7? <FaStar/> : <FaStarHalfStroke/>   } {data.rating}</p>
                <p className='title'>{data.title}</p>
                <p className='desc'>{data.description}</p>
                <p className='sale-num'>{data.sales} <span>sales</span></p>
                <div className="pay-dis">
                    <p> old price : <del> {data.price} </del></p>
                    <p className='now'>  now:<strong>{data.discount}</strong></p>
                </div>
                <div className="dur-hrs">
                    <p> <BsClock /> {data.duration}</p>
                    <p> <IoBookSharp />{data.lessons}</p>
                </div>
            </div>
            <p className='prof'>prepared by: <span>{data.prof}</span> </p>
            <button className='btn btn-learnmore'>lrean more <FaLongArrowAltRight/></button>
        </div>

    </div>
  )
}
