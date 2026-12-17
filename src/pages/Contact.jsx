import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { FaPhoneAlt } from "react-icons/fa";
import PageHero from "../components/PageHero";

const Contact = () => (
  <div className="page-shell">
    <PageHero
      eyebrow="We'd love to hear from you"
      title="Come say hello."
      description="Have a question, need prayer, or planning a visit? Reach out to the Dunamis church family."
    />

    <section className="page-section">
      <div className="page-container contact-layout">
        <div className="contact-details">
          <div className="contact-map">
            <iframe
              title="Map showing Dunamis Revival Centre in Harare"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.4635874199093!2d30.975206874142103!3d-17.910518878610972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a1b039e96045%3A0xe05f5c2d2c0d27f2!2sA.F.M%20in%20Zimbabwe%2C%20Dunamis%20Assembly%20Harare!5e0!3m2!1sen!2szw!4v1728689807437!5m2!1sen!2szw"
            />
          </div>
          <div className="contact-info">
            <div className="contact-info-item">
              <span className="contact-info-icon"><FiMapPin aria-hidden="true" /></span>
              <div>
                <h2>Find us</h2>
                <p>Dunamis Revival Centre<br />Harare, Zimbabwe</p>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon"><FaPhoneAlt aria-hidden="true" /></span>
              <div>
                <h2>Call us</h2>
                <a href="tel:0242613042">0242 613 042</a>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-icon"><FiArrowUpRight aria-hidden="true" /></span>
              <div>
                <h2>Email</h2>
                <a href="https://veilmail.io/e/FkKh7o">Reveal our email address</a>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" action="https://fabform.io/f/{form-id}" method="post">
          <p className="home-eyebrow"><span className="home-eyebrow-line" />Get in touch</p>
          <h2>Send us a message.</h2>
          <p className="contact-form-intro">Tell us how we can help. We look forward to hearing from you.</p>
          <div className="contact-field">
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" type="text" name="name" autoComplete="name" />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" type="email" name="email" autoComplete="email" />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">How can we help?</label>
            <textarea id="contact-message" name="message" rows="5" />
          </div>
          <button type="submit" className="home-button home-button-blue">
            Send message <FiArrowUpRight aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  </div>
);

export default Contact;
