import React from 'react'
import "./Contact.css";
import contact from "../../assets/contact.png"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)



function Contact() {
  useGSAP(() => {

    gsap.from("#contactHeading",{
      scale: 0.8,
      duration: 1,
      opacity: 0,
      stagger:1,
      scrollTrigger:{
        trigger:"#contactHeading",
        scroller:"body",
        scrub:2,
        // markers:true,
        start:"top 80%",
        end: "top 30%"

      }
    })

    gsap.from(".leftcontact img", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".leftcontact img",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"

      }
    })

    gsap.from("form", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "form",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%"

      }
    })

  })


  return (
    <div id="contact">
      <h1 id="contactHeading">CONTACT</h1>

      <div className="contactContainer">
        
        <div className="leftcontact">
          <img src={contact} alt="" />
        </div>

        <div className="rightcontact">
          <form action="https://formspree.io/f/meelbwnd" method='post'>
            <input name="Username" type="text" placeholder="Enter Your Name" />
            <input name="Email" type="email" placeholder="Enter Your Email" />
            <textarea name="message" id="textarea" placeholder='Message Me'></textarea>
            <input type="submit" id="btn" value="Submit" />
          </form>
        </div>
      </div>

    </div>
  )
}

export default Contact
