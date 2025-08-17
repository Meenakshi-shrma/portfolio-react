import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import About_profile from '../../assets/About_profile.svg'
const About = () => {
  return (
    <div id='about' className='about'>
      
<div className="about-title">
<h1>About me</h1>
<img src= {theme_pattern} alt="" />
</div>
<div className='about-sections'>

<div className="about-left">
    <img src= {About_profile} alt="" />
</div>

<div className="about-right">
    <div className="about-para">
        <p>I am a passionate Frontend Developer with experience in building responsive, user-friendly, and visually appealing websites.  
With a strong foundation in HTML, CSS, JavaScript, and the MERN stack, I enjoy turning ideas into functional digital products.  </p>
        <p></p>
    </div>
    <div className="about-skills">
        <div className="about-skill">
<p><span>HTML , CSS & Java Script</span></p> <hr  style={{width:"50%"}}/>
        </div>

        <div className="about-skill">
<p> <span>Reactjs , Nodejs & Expressjs</span> </p> <hr  style={{width:"40%"}}/>
        </div>

        <div className="about-skill">
<p> <span>MongoDB &  SQL</span> </p> <hr  style={{width:"60%"}}/>
        </div>

        
 <div className="about-skill">
<p><span>Git & GitHub</span></p> <hr  style={{width:"70%"}}/>
        </div>
</div>
    </div>
</div>

<div className="about-achivements">
    <div className="about-achivement">
<h1>Projects Completed </h1>
<p>
  Completed 6 projects using HTML, CSS, and JavaScript, along with 2 MERN stack applications. 
</p>
</div>
<hr />


<div className="about-achivement">
<h1>Certifications </h1>
<p>
  Earned a CAD(Certified  Administration Services) certification and a certificate for successfully clearing the Comman Internship Test.
</p>
</div>
<hr />


<div className="about-achivement">
<h1>Internship </h1>
<p>
   Completed web development internships at Alpha Intern and CodeSoft, gaining hands-on experience in building responsive and user-friendly web applications.
</p>
</div>

    </div>


</div>
   
  )
}

export default About
