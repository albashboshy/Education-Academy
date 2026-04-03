import React from "react";
import SectionHeader from "./sectionHeader";
import Coursecard from "./coursecard";
import {coursesdata} from "./data";
export default function Courses() {

  return (
    <div className="courses-section">
      <div className="container">
        <SectionHeader
          title="Make online education accessible"
          description="education is the most powerful weapon which you can use to change the world, and the shape of future. at our platform we believe in making learning accessible to everyone"
        />
        <div className="course-container">
          
        {
          coursesdata.map((item) => (
            <Coursecard 
              key={item.id}
              data={item}
              
            />
          ))
        }
        </div>
      
      </div>
    </div>
  );
}
