import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from "../../assets/mern.png"
import java from "../../assets/java.png"
import dsa from "../../assets/dsa.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
// import { ScrollTringer } from 'gsap/all'
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

function About() {
  useGSAP(() => {

    gsap.from("#aboutHeading",{
      scale: 0.8,
      duration: 1,
      opacity: 0,
      stagger:1,
      scrollTrigger:{
        trigger:"#aboutHeading",
        scroller:"body",
        scrub:2,
        // markers:true,
        start:"top 80%",
        end: "top 30%"

      }
    })


    gsap.from(".circle", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"

      }
    })

    gsap.from(".line", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".line",
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"

      }
    })


    gsap.from(".aboutdetails h1", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails h1",
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"

      }
    })

    gsap.from(".aboutdetails ul", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".aboutdetails ul",
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"

      }
    })

    gsap.from(".rightabout", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".rightabout",
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%"

      }
    })
    //     gsap.from(".rightabout .card",{
    //   x:100,
    //   opacity:0,
    //   stagger:0.3,
    //   scrollTrigger:{
    //     trigger:".rightabout",
    //     start:"top 70%"
    //   }
    // })

  });
  return (
    <div id="about">
      <h1 id="aboutHeading">ABOUT US</h1>


      <div className="aboutContainer">

        <div className="leftabout">
          <div className="circle-line">
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle"></div>

          </div>
          <div className="aboutdetails">
            <div className="personalinfo">
              <h1>Personal Info</h1>
              <ul>
                <li>
                  <span>NAME</span> : KUMARI PRIYA
                </li>
                <li>
                  <span>AGE</span> : 23 YEARS
                </li>
                <li>
                  <span>GENDER</span> : FEMALE
                </li>
                <li>
                  <span>LANGUAGE KNOWN</span> : ENGLISH, HINDI
                </li>
              </ul>
            </div>

            <div className="education">
              <h1>Education</h1>
              <ul>
                <li>
                  <span>DEGREE</span> : B.TECH
                </li>
                <li>
                  <span>BRANCH</span> : COMPUTER SCIENCE & ENGINEERING
                </li>
                <li>
                  <span>CGPA</span> : 8.1
                </li>

              </ul>
            </div>
            <div className="skills">
              <h1>SKILLS</h1>
              <ul>
                <li>
                  MERN STACK WEB DEVELOPER
                </li>
                <li>
                  DSA
                </li>
                <li>
                  JAVA
                </li>

              </ul>
            </div>
          </div>
        </div>
        <div className="rightabout">
          <Card title="MERN STACK WEB DEVELOPER" image={mern} />
          <Card title="JAVA" image={java} />
          <Card title="DSA" image={dsa} />

        </div>

      </div>


    </div>
  )
}

export default About
