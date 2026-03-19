import React from 'react'
import "./Projects.css"
import Card from '../Card/Card'
import lms from "../../assets/lms.png"
import askme from "../../assets/askMeVirtualAssistant.png"
import priZen from "../../assets/priZen.png"
import foodizo from "../../assets/foodizo.png"
import weatherapp from "../../assets/weatherApp.png"
import img from "../../assets/imageGallary.png"
import stopwatch from "../../assets/stopWatch.png"
import analogClock from "../../assets/analogClock.png"
import todo from "../../assets/ToDo.png";
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)


function Projects() {
  useGSAP(()=>{
    gsap.from("#projectHeading",{
      scale: 0.8,
      duration: 1,
      opacity: 0,
      stagger:1,
      scrollTrigger:{
        trigger:"#projectHeading",
        scroller:"body",
        scrub:2,
        // markers:true,
        start:"top 80%",
        end: "top 30%"

      }
    })

    gsap.from(".slider",{
      x:100,
      duration: 1,
      opacity: 0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroller:"body",
        scrub:2,
        start:"top 80%",
        end: "top 30%"

      }
    })

  })

  return (
    <div id="projects">
      <h1 id="projectHeading">PROJECTS</h1>
      <div className="slider">
        <Card title="SMART LEARN - AI POWERED LMS" image={lms}/>
        <Card title="FOODIZO - FOOD DELIVERY" image={foodizo}/>
        <Card title="PRIZEN - AI CHATBOT" image={priZen}/>
        
        <Card title="ASKME - VIRTUAL ASSISTANT" image={askme}/>
        <Card title="WEATHER APP" image={weatherapp}/>
        <Card title="IMAGE GALLARY" image={img}/>
        <Card title="ANALOG CLOCK" image={analogClock}/>
        <Card title="TO-DO LIST" image={todo}/>
        <Card title="STOP WATCH" image={stopwatch}/>
        

      </div>
    </div>
  )
}

export default Projects
