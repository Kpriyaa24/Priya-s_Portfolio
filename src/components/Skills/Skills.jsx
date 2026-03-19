import React from "react";
import "./Skills.css";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaGithub,
  FaJava,
  FaLock,
  FaServer
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGreensock,
  SiPostman,
  SiGit,
  SiC,
  SiNetlify,
  SiVercel,
  SiFigma,
  SiPython, SiFormspree, SiThunderstore
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

gsap.registerPlugin(ScrollTrigger);

function Skills() {

  useGSAP(() => {

    const cards = gsap.utils.toArray(".skillCard");

    cards.forEach((card, index) => {

      gsap.from(".skillsHeading",{
      scale: 0.8,
      duration: 1,
      opacity: 0,
      stagger:1,
      scrollTrigger:{
        trigger:".skillsHeading",
        scroller:"body",
        scrub:2,
        // markers:true,
        start:"top 80%",
        end: "top 30%"

      }
    })

      // last card bottom to top
      if (index === cards.length - 1) {

        gsap.from(card, {
          y: 120,
          opacity: 0,
          duration: 1,
          
          scrollTrigger: {
            trigger: card,
            scroller: "body",
            scrub: 2,
            start: "top 80%",
            end: "top 30%"
          }
        });

      }

      // even cards left → right
      else if (index % 2 === 0) {

        gsap.from(card, {
          x: -120,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: card,
            scroller: "body",
            scrub: 2,
            start: "top 80%",
            end: "top 30%"
          }
        });

      }

      // odd cards right → left
      else {

        gsap.from(card, {
          x: 120,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: card,
            scroller: "body",
            scrub: 2,
            start: "top 80%",
            end: "top 30%"
          }
        });

      }

    });

  });

  return (
    <section id="skills">

      <h1 className="skillsHeading">MY SKILLS</h1>

      <div className="skillsContainer">

        {/* Frontend */}
        <div className="skillCard">
          <h2>Frontend</h2>

          <div className="skillsGrid">
            <div className="skill"><FaHtml5 color="#E34F26"/> HTML</div>
            <div className="skill"><FaCss3Alt color="#1572B6"/> CSS</div>
            <div className="skill"><FaJs color="#F7DF1E"/> JavaScript</div>
            <div className="skill"><SiTypescript color="#3178C6"/> TypeScript</div>
            <div className="skill"><FaBootstrap color="#7952B3"/> Bootstrap</div>
            <div className="skill"><SiTailwindcss color="#38BDF8"/> Tailwind</div>
            <div className="skill"><FaReact color="#61DBFB"/> React</div>
            <div className="skill"><SiRedux color="#764ABC"/> Redux</div>
            <div className="skill"><SiNextdotjs color="#fff"/> Next JS</div>
            <div className="skill"><SiGreensock color="#88CE02"/> GSAP</div>
          </div>
        </div>

        {/* Backend */}
        <div className="skillCard">
          <h2>Backend</h2>

          <div className="skillsGrid">
            <div className="skill"><FaNodeJs color="#3C873A"/> Node JS</div>
            <div className="skill"><SiExpress color="#fff"/> Express JS</div>
            <div className="skill"><FaLock color="#ffcc00"/> Authentication</div>
            <div className="skill"><FaServer color="#4CAF50"/> Middleware</div>
            <div className="skill"><SiMongodb color="#47A248"/> MongoDB</div>
          </div>
        </div>

        {/* Database */}
        <div className="skillCard">
          <h2>Database</h2>

          <div className="skillsGrid">
            <div className="skill"><SiMysql color="#4479A1"/> MySQL</div>
            <div className="skill"><SiMongodb color="#47A248"/> MongoDB</div>
          </div>
        </div>

        {/* Tools */}
        <div className="skillCard">
          <h2>Tools</h2>

          <div className="skillsGrid">
            <div className="skill"><SiGit color="#F1502F"/> Git</div>
            <div className="skill"><FaGithub color="#fff"/> GitHub</div>
            <div className="skill"><SiPostman color="#FF6C37"/> Postman</div>
            <div className="skill">
  <SiThunderstore color="#4C83FF"/> Thunder Client
</div>
            <div className="skill"><VscVscode color="#007ACC"/> VS Code</div>
            <div className="skill"><SiNetlify color="#00C7B7"/> Netlify</div>
            <div className="skill"><SiVercel color="#fff"/> Vercel</div>
            <div className="skill"><SiFigma color="#F24E1E"/> Figma</div>
            <div className="skill">
  <SiFormspree color="#E5122E"/> Formspree
</div>
          </div>
        </div>

        {/* Languages */}
        <div className="skillCard">
          <h2>Languages</h2>

          <div className="skillsGrid">
            <div className="skill"><SiC color="#A8B9CC"/> C</div>
            <div className="skill"><FaJava color="#f89820"/> Java</div>
            <div className="skill"><SiPython color="#3776AB"/> Python</div>
            <div className="skill"><FaJs color="#F7DF1E"/> JavaScript</div>
            <div className="skill"><SiTypescript color="#3178C6"/> TypeScript</div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;