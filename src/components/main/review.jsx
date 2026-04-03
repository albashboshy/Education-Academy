import React from "react";
import { FaStarHalfStroke } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
export default function Review({desc, img, name, job,ico}) {
let verygood = [<FaStar/>,<FaStar/>,<FaStar/>,<FaStar/>,<FaStar/>]
let good = [<FaStar/>,<FaStar/>,<FaStar/>,<FaStar/>,<FaStarHalfStroke/>]
  return (
    <div className="review">
      <div className="icons">
        {ico==="very good"? (verygood.map((item,index)=><span key={index}>{item}</span>)): (good.map((item,index)=><span key={index}>{item}</span>))}
         
      </div>
      <p className="description">
        {desc}
      </p>
      <div className="rev-info">
        <img src={img} alt="image" />
        <div className="info">
          <p className="name">{name}</p>
          <p className="job">{job}</p>
        </div>
      </div>
    </div>
  );
}
