import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";

export const metadata = {
  title: "Contact Us | Anandbodh™ – Get In Touch",
  description: "Connect with our wellness experts. Get support, ask questions, or learn more about our evidence-based wellness programs.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="page-hero">
          <div className="container">
            <h1>Get In Touch</h1>
            <p>Connect with our wellness experts and join the happy life community</p>
          </div>
        </section>
        
        <section className="section">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-info">
                <h2>Contact Information</h2>
                <div className="contact-item">
                  <h3>📍 Address</h3>
                  <p>B1/21, Gandhi Path Rd<br />Vaishali Nagar<br />Jaipur, Rajasthan 302021, India</p>
                </div>
                
                <div className="contact-item">
                  <h3>✉️ Email</h3>
                  <p><a href="mailto:hello@anandbodh.com">hello@anandbodh.com</a></p>
                </div>
                
                <div className="contact-item">
                  <h3>🌐 Website</h3>
                  <p><a href="/">anandbodh.com</a></p>
                </div>
                
                <div className="contact-item">
                  <h3>📱 Social Media</h3>
                  <div className="social-links">
                    <a href="https://www.youtube.com/@anandbodh" target="_blank">YouTube</a>
                    <a href="https://www.instagram.com/anandbodh" target="_blank">Instagram</a>
                    <a href="https://www.facebook.com/anandbodh" target="_blank">Facebook</a>
                    <a href="https://www.linkedin.com/company/anandbodh" target="_blank">LinkedIn</a>
                  </div>
                </div>
              </div>
              
              <div className="contact-form">
                <h2>Send us a Message</h2>
                <form>
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input type="text" id="subject" name="subject" required />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="5" required></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </section>
        
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}