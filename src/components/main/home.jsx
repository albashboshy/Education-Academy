import React from 'react'
import '../../index.css'
import Card from './card'
import { Data } from './data'
export default function Home() {
   
  return (
    <div className='home'>
        <div className="container">
            <div className="home-header">
                <span>Join Us</span>
                <h1>the best online learning platform <br>
                </br> in the world</h1>
                <p>we know how to make learning easy and fun for you. if you want to learn anything from the comfort of your home.</p>
                <div className="links">
                    <button className='btn btn-quote'><a href="#"> get quote now</a></button>
                    <button className='btn btn-learnmore'><a href="#"> learn more</a></button>
                </div>
            </div>

            <div className="cards">
                   {
             Data.map((item)=><Card key={item.id} data={item}/>)
         }
            </div>
        </div>

    </div>
  )
}
