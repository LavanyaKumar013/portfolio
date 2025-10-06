import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Social.css"; 

export default function Social(){
    return(
        
    <div className="social-icons">
      <a
        href="https://github.com/LavanyaKumar013"
        target="_blank"
        rel="noopener noreferrer"
        className="icon github"
      >
        <FaGithub />
      </a>

      <a
        href="https://www.linkedin.com/in/yourusername/"
        target="_blank"
        rel="noopener noreferrer"
        className="icon linkedin"
      >
        <FaLinkedin />
      </a>
    </div>
 
    )
}