import React from 'react'
import './Footer.css'
import { Link } from "react-scroll";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {

    return (
        <footer id="footer">

            <h2 className="footerHeading">Kumari Priya</h2>

            <ul className="footerLinks">
                <li><Link to="home" smooth={true} duration={500}>Home</Link></li>
                <li><Link to="about" smooth={true} duration={500}>About</Link></li>
                <li><Link to="projects" smooth={true} duration={500}>Projects</Link></li>
                <li><Link to="contact" smooth={true} duration={500}>Contact</Link></li>
            </ul>

            <ul className="socialIcons">
                <li>
                    <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                        <FaGithub />
                    </a>
                </li>

                <li>
                    <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin />
                    </a>
                </li>


            </ul>

            <p className="footerEmail">
                <FaEnvelope /> <a href="mailto:kp26112002@gmail.com">kp26112002@gmail.com</a>
            </p>



            <p className="copyright">
                © {new Date().getFullYear()} Kumari Priya. All Rights Reserved.
            </p>

        </footer>
    )
}

export default Footer