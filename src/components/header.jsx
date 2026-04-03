import React from 'react'
import "./header.css"
import logo from '../assets/logo.png'
import { IoCloseCircle } from "react-icons/io5";
import { TiThMenu } from "react-icons/ti";


export default function Header() {
    let remove= ()=>{
        document.querySelector(".categories").classList.remove("active")
    }
  return (
<header className='top-header'>
<div className="container">
        <div className="nav-bar">
            <a href="#" className='logo'><img className='img-logo' src={logo} alt="" /></a>
            <ul className='categories'>
                   <IoCloseCircle  className='close' onClick={()=>{
                  remove()
                   }}/>
                <li onClick={()=>{
                    remove()
                }}><a href="#">Home</a></li>
                 <li onClick={()=>{
                    remove()
                }}><a href="#">products</a></li>
                <li onClick={()=>{
                    remove()
                }}><a href="#price">pricing</a></li>
                <li onClick={()=>{
                    remove()
                }}> <a href="#contactUs">Contact Us</a></li>
             
            </ul>
            <div className="contants">
                <a href="#login" className='login'> login</a>
                <a href="#contactUs" className='sign-up'> join us</a>
            </div>
            <TiThMenu  className='menu' onClick={()=>{
                document.querySelector(".categories").classList.add("active")
            }}/>
        </div>
    </div>
    </header>
  )
}
