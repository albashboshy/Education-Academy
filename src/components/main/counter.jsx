import React, { useEffect } from 'react'
import { FaChalkboardTeacher, FaBookOpen } from "react-icons/fa";
import { PiStudent } from "react-icons/pi";

export default function Counter() {
    

  
  return (
    <div className='counter-section'>
      <div className="container">
        <h2 className='counter-title'>our statistics </h2>
        <div className="counter-container">
            <div className="counter-card">
                <h2>30</h2>
                <FaChalkboardTeacher />
                <p>constructors</p>
            </div>
            <div className="counter-card">
                <h2>600</h2>
                <PiStudent />
                <p>students</p>
            </div>
            <div className="counter-card">
                <h2>450</h2>
                <FaBookOpen />
                <p>courses Online</p>
            </div>
         
        </div>
      </div>
    </div>
  )
}
