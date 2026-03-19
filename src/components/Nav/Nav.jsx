import React, { useRef } from 'react'
import "./Nav.css"
import { Link } from "react-scroll"
import { useGSAP } from "@gsap/react"
import gsap from 'gsap'
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Nav() {
  let menu = useRef()
  let mobile = useRef()


  useGSAP(() => {
    let tl = gsap.timeline()
    tl.from("nav h1", {
      y: -100,
      duration: 1,
      opacity: 0
    })
    // tl.from("nav ul li", {
    //   y: -100,
    //   duration: 1,
    //   opacity: 0,
    //   stagger: 1
    // })
  })

  return (
    <nav>

      
      

      <h1>PORTFOLIO</h1>

      <ul className='centermenu'>
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={500}><li>Home</li></Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={500}><li>About</li></Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={500}><li>Projects</li></Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500}><li>Contact</li></Link>
      </ul>

      
      <ul className='socialmenu'>
        <li>
          <a href="https://github.com/Kpriyaa24" target="_blank">
            <FaGithub/>
          </a>
        </li>

        <li>
          <a href="https://www.linkedin.com/in/kumari-priya-862154276" target="_blank">
            <FaLinkedin/>
          </a>
        </li>
      </ul>


      {/* Hamburger */}
      <div className="hamburger" ref={menu} onClick={() => {
        mobile.current.classList.toggle("activemobile")
        menu.current.classList.toggle("activeham")
      }}>
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>

      {/* Mobile Menu */}
      <ul className='mobilemenu' ref={mobile} >
        <Link to="home" activeClass="active" spy={true} smooth={true} duration={500}><li>Home</li></Link>
        <Link to="about" activeClass="active" spy={true} smooth={true} duration={500}><li>About</li></Link>
        <Link to="projects" activeClass="active" spy={true} smooth={true} duration={500}><li>Projects</li></Link>
        <Link to="contact" activeClass="active" spy={true} smooth={true} duration={500}><li>Contact</li></Link>

        <li>
          <a href="https://github.com/yourusername" target="_blank">
            <FaGithub />
          </a>
        </li>

        <li>
          <a href="https://linkedin.com/in/yourusername" target="_blank">
            <FaLinkedin />
          </a>
        </li>

      </ul>
    </nav>
  )
}

export default Nav
