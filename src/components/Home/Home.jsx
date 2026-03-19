import React from 'react'
import "./Home.css"
import profile from "../../assets/profile.jpeg"
//import ReactTypingEffect from 'react-typing-effect';
// import TypingEffect from "react-typing-effect"
import { TypeAnimation } from "react-type-animation";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';


function Home() {

  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from(".line1", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    tl1.from(".line2", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    tl1.from(".line3", {
      y: 80,
      duration: 1,
      opacity: 0
    })
    tl1.from(".homePara", {
      y: 50,
      opacity: 0,
      duration: 1
    })
    tl1.from(".resume", {
      y: 50,
      opacity: 0,
      duration: 1
    })
    gsap.from(".righthome img", {
      x: 200,
      duration: 1,
      opacity: 0
    })

  })

  return (
    <div id="home">
      <div className='lefthome'>
        <div className="homedetails">
          <div className="line1">Hi, I'm</div>
          <div className="line2">KUMARI PRIYA</div>

          {/* <div className="line3">
            <ReactTypingEffect
            text={["WEB DEVELOPER", "SOFTWAER DEVELOPER", "EDITOR"]}
            speed={100}
            eraseSpeed={50}
            eraseDelay={1000}
            typingDelay={50}
            cursor='|'
            />
          </div> */}


          {/* yaha ReactTypingEffect use nhi hoga..bcoz..wo latest version me use nhi hoga */}
          <div className="line3">
            I am&nbsp;
            <span className="typingText">
              <TypeAnimation
              sequence={[
                "WEB DEVELOPER", 1500,
                "MERN Stack Developer", 1500,
                "PROGRAMMING", 1500
              ]}
              speed={50}
              repeat={Infinity}
              cursor={true}
            />
            </span>
            
          </div>
          <p className="homePara">
            B.Tech Computer Science undergraduate (2024–2027) with experience in React.js, Java, and full-stack web development. Seeking an internship to apply my skills and contribute to real-world software projects.
          </p>


          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className='resume'>
            <button>RESUME</button>
          </a>


        </div>

      </div>
      <div className="righthome">
        <img src={profile} alt="Kumari Priya profile" />
      </div>

    </div>
  )
}

export default Home
