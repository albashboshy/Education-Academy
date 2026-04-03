import React from "react";
import SectionHeader from "./sectionHeader";
import Review from "./review";
import one from "../../assets/oneRe.jpg";
import two from "../../assets/twoRe.jpg";
import three from "../../assets/threeRe.jpg"
export default function Rating() {
  return (
    <div className="rating-section">
      <div className="container">
        <SectionHeader
          title="each and every student is unique and important"
          description=" discover what our students are saying about us based on their ratings, with us you can be sure of your future success."
        />
      </div>
      <div className="container">
       <div className="review-container">
         <Review
          desc="I have had an excellent experience with these online courses. The
        content is well-structured and easy to follow, making complex topics
        simple to understand. The instructors are knowledgeable, engaging, and
        always provide practical examples that help apply what you learn. I
        especially appreciate the flexibility to learn at my own pace and
        revisit lessons whenever I need. Overall, these courses have been
        incredibly valuable for my personal and professional growth, and I
        highly recommend them to anyone looking to expand their skills online."
          img={one}
          name="john smith"
          job="software engineer"
          ico="very good"
        />

        <Review
          desc="I have had an excellent experience with these online courses. The content is well-structured and easy to follow, making complex topics easier to understand. The instructors are knowledgeable, engaging, and consistently provide practical examples that help you apply what you learn. I especially appreciate the flexibility to learn at my own pace and revisit lessons whenever needed. Overall, these courses have been incredibly valuable for my personal and professional growth, and I highly recommend them to anyone looking to expand their skills online."
          img={two}
          name="steven hook"
          job="graphic designer"
          ico="good"
        />
        <Review desc="I’ve had a great experience with these online courses. The material is well-organized and simple to follow, breaking down difficult concepts into something easy to grasp. The instructors are experienced, engaging, and always share real-life examples that make the learning process more effective. I really value the ability to study at my own pace and go back to lessons whenever necessary. Overall, these courses have played an important role in my personal and career development, and I strongly recommend them to anyone who wants to grow their skills online." 
        img={three}
        name="mahmoud ahmed"
        job="web developer"
        ico="very good"
        />
        
       </div>
      </div>
    </div>
  );
}
