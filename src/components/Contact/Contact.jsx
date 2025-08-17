import React from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {

const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "29cc0539-c4c7-4edc-9c2b-9b8377e3ae5c");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
      alert(res.message);
    }
  };


    return (
        <div id='contact' className='contact'>
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's Talk</h1>
                    <p>“I’m always open to exciting opportunities, collaborations, and creative projects. Whether you have an idea, a challenge, or just want to connect, feel free to reach out — let’s create something impactful together!”</p>
                   <div className="contact-details">
                    <div className="contact-detail">
<img src={mail_icon} alt="" /> <p>mshrmaaa05@gmail.com</p>
                    </div>
                    <div className="contact-detail">
<img src={call_icon} alt="" /> <p>+91-7015517183</p>
                    </div>
                    <div className="contact-detail">
<img src={location_icon} alt="" /><p>Huda Sec 6 , Hansi</p>
                    </div>
                </div>
            </div>
            <form  onSubmit={onSubmit} className="contact-right">
                <label htmlFor="">Your Name</label>
                <input type="text" placeholder='Enter your name' name = 'name' />
                <label htmlFor="">Your Email</label>
                <input type="email" placeholder='Enter your email'  name = 'email'/>
                <label htmlFor="">Write your message here </label>
                <textarea name="message"rows='8' placeholder='Enter your mesaage here'></textarea>
                <button  type='submit' className="contact-submit">Submit now</button>
            </form>
        </div>
        </div>
    )
}

export default Contact
