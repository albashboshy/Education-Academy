import React from 'react'

export default function Card({data}) {

  return (
    <div className='card'>
        <div className="card-header">
            <div className="card-icon" style={{color:data.color, backgroundColor:data.bgColor}}>{data.img}</div>
            <h3 className='title'>{data.title}</h3>           
        </div>
        <p className='description'>{data.discription}</p>
    </div>
  )
}
