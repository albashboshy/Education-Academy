import React from 'react'
import { FaCaretUp,FaFacebook, FaInstagram} from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { CiYoutube } from "react-icons/ci";


export default function Footer() {
    
    function up() {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  return (
    <div className='footer-section'>
        <div className="container">
                <button onClick={()=>{
                    up()
                }} className='btn-up'><FaCaretUp /></button>
          <div className="info-web-site">
            <div className="big row">
              <h2>Our Academy</h2>
              <div className="address">
                <p>Address:<span> kuwait - kuwait-city</span></p>
              
              </div>
              <div className="phone">
                <p>phone : <span>0965 6666989078</span></p>
          
              </div>
              <p className='email'>email :  <span>mahmoud181712@gmail.com</span></p>
            </div>
            <div className="row">
              <h2>About</h2>
              <div className="row-info">
                <p>Vision</p>
                <p>culture</p>
                <p>Instructors</p>
              </div>
             
            </div>
                  <div className="row">
              <h4>Follow  us</h4>
              <div className="f-icons">
                  <FaFacebook />
                  <FaInstagram />
                  <RiTwitterXLine/>
                  <CiYoutube />
              </div>
            </div>
            </div>      
          <div className="footer-content">
            <p className='copy-right'>&copy;{new Date().getFullYear()} copyright all right reserved</p>
            <p>design by <span> &hearts; Mahmoud Ahmed &hearts;</span></p>
          </div>
        </div>
    </div>
  )
}
