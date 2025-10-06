import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { CgAlarm,CgAppleWatch } from "react-icons/cg";
import "./Contact.css"

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_slogpj7",     // Replace with your EmailJS service ID
      "template_q0ep9lr",    // Replace with your EmailJS template ID
      form.current,
      "p_LoRR5l0YTcEbXbZ"      // Replace with your EmailJS public key
    )
    .then(
      (result) => {
        alert("Message sent successfully!");
      },
      (error) => {
        alert("Failed to send message. Try again.");
        console.log(error.text);
      }
    );

    e.target.reset(); // Clear the form
  };

  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <div className="alarm">
       speed up<CgAlarm color="red" /></div>
       {/* <CgAppleWatch/> */}
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <input type="text" name="user_name" placeholder="Your Name" required />
        <input type="email" name="user_email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required></textarea>
        <button type="submit" className="btn">Send Message</button>
      </form>
      <p>📧 <a href="mailto:kumarbatchu013@gmail.com">kumarbatchu013@gmail.com</a></p>
      <p>📞 9701956103</p>
      <p>📍 Krishna District, Andhra Pradesh</p>
    </section>
  );
}

export default Contact;
