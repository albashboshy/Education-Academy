import React from 'react'
import { useState } from 'react'
import { FiCheckCircle } from "react-icons/fi";
export default function Login() {
  let [data, setData] = useState({
    username: "",
    password: "",
  })
  let [sucess, setSucess] = useState(false)
  let change=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
   
  }
  let removevalue=()=>{
    document.querySelector("#username").value=""
    document.querySelector("#password").value =""
    setSucess(false)
  }
  const handleSubmit =(e)=> {
    e.preventDefault();
    if(!data.username && !data.password){
      document.querySelector("#username").setAttribute("required","true")
      document.querySelector("#password").setAttribute("required","true")

        
    }
    setSucess(true)
    setTimeout(removevalue,2000)
    
    
     
   
  }
  return (
        <div className="login-section" id='login'>
               <div className="container login-form">
         <h2 className='con-log'>Login</h2>

      <form onSubmit={(e)=>{
          handleSubmit(e  )
      }}  >
        <input id='username' type="text" placeholder="Username" onChange={(e)=>{
          change(e)
        }} />
        <input id='password' type="password" placeholder="Password"  onChange={(e)=>{
          change(e)
        }}/>
        <button type="submit">Login</button>
      </form>
    </div>
          {sucess && <div className='success container'>
            <FiCheckCircle />
            <p>login successfuly</p>
          </div>}
        </div>
)
}
