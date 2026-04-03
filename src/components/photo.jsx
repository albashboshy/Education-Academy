import React from 'react'
import edu from "../assets/education.jpg"
export default function Photo() {
  return (
    <div className='photo-section'>
        <h2 className='photo-title'> our Students</h2>
     <img src={edu} alt="photo"  />
    </div>
  )
}
