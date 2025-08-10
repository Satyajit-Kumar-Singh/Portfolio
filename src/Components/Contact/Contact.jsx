import './Contact.css'
import call from '../../assets/call.png'
import location from '../../assets/location.png'
import mail from '../../assets/mail.png'
import React, {useRef} from 'react'
import emailjs from 'emailjs-com'


const Contact = () => {
  const form = useRef();

  const sendEmail = (e) =>{
    e.preventDefault();


    emailjs.sendForm("service_colc3ks","template_vcf9myt", form.current, "iHdLKUr0KIk7xRoj9")      
    .then((result)=>{
      alert("Message Send Successfully")
    }, (error) =>{
      alert("Something went worng,try again!");
      console.log(error.text);
    });

    e.target.reset(); 
  }

  return (
    <div id='contact' className='contact'>
        <div className="contact-title">
            <h1>Get in touch</h1>
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h1>Let's talk</h1>
                <p>"Have a project in mind or just want to say hello! feel free to reach out!"</p>
                <div className="contact-details">
                    <div className="contact-detail">
                       <img src={mail} alt="" /><p>satyajitkumar308@gmail.com</p>    {/**Add icon also latter */}
                    </div>
                     <div className="contact-detail">
                         <img src={call} alt="" /><p>+8521082033</p>
                    </div>
                     <div className="contact-detail">
                        <img src={location} alt="" /><p>Bihar, India</p>
                    </div>
                </div>
            </div>

            <form  ref={form} onSubmit={sendEmail} className="contact-right">
                <label htmlFor=''>Your Name</label>
                <input type="text" placeholder='Enter your name' name='name' />
                <label htmlFor="">Your Email</label>
                <input type="email" placeholder='Enter Your email' name='email' />
                <label htmlFor="">Write your message here</label>
                <textarea name='message' rows="8" placeholder='Enter your message' ></textarea>
                <button type='submit' className="contact-submit">Submit now</button>
            </form>
        </div>
    </div>
  )
}

export default Contact;