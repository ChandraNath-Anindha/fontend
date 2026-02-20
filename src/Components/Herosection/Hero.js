import './Hero.css';
import React from 'react'
import {Rectangle1,Rectangle2} from '../../icon/index'
function Hero() {
  return (
  

        <div className="container">
            
            <div className="">
                <h1 className="header">
                    Do it <span className="right">right</span>
                </h1>
            </div>


                <div className="heroimg">
                    <div className="popups">
                        <div className="text">
                            <h1>NIKE AIR MAX</h1>
                            <p>Nike introducing the new air max for everyone's comfort</p>
                            <button className="btn btn-primary" >SHOP NOW</button>
                        </div>
                    </div>
                    <div className="cornerimg">
                        <img src={Rectangle2} alt="" />
                        <img src={Rectangle1} alt="" />
                    </div>
                    <div className="title">
                        <p >Nike product of the year </p>
                    </div>
                </div>
            </div>      
   
  )
}

export default Hero
