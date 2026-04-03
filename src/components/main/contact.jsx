import React from "react";
import { useState } from "react";
import {FiCheckCircle} from "react-icons/fi"
export default function Contact() {
    let [data, setData] = useState({
      yourname: "",
      youremail: "",
    })
    let [sucess, setSucess] = useState(false)
    let change=(e)=>{
      setData({...data,[e.target.name]:e.target.value})
      console.log(data)
     
    }
    let removevalue=()=>{
      document.querySelector("#name").value=""
      document.querySelector("#email").value =""
      document.querySelector("#message").value =""
      setSucess(false)
    }
    const handleSubmit =(e)=> {
      e.preventDefault();
     
      setSucess(true)
      setTimeout(removevalue,2000)
      
      
       
     
    }
  return (
    <div className="contact-us">
        <div className="container" id="contactUs">
        <h2 className="con-log">Contact Us</h2>

      <form className="contact-form" onSubmit={(e)=>{
        handleSubmit(e)
      }}  >
        <input type="text" id="name" placeholder="Your Name" required onChange={(e)=>{
          change(e)
        }} />
        <input type="email"  id="email"  placeholder="Your Email" required  onChange={(e)=>{
          change(e)
        }}/>
        <textarea placeholder="Your Message" id="message" rows="5" required></textarea>

        <button type="submit">Send Message</button>
      </form>
      {sucess && <div className='success-cont container'>
                  <FiCheckCircle />
        <p>message sent successfuly</p> </div>}
        </div>
    </div>
  );
}
