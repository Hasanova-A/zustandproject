import { IoLocationOutline, IoChatbubblesOutline, IoCallOutline } from "react-icons/io5";
import { HiArrowUpRight } from "react-icons/hi2";

const ContactPage = () => {
  return (
    <section className="contact-section">
      <div className="container">
        <div className="row contact-row">
          <div className="col-12 col-lg-5">
            <h1 className="contact-title">Contact Info</h1>

            <div className="contact-info-item">
              <div className="contact-icon">
                <IoLocationOutline />
              </div>

              <div>
                <h4>Head Office</h4>
                <p>
                  187 Rogers dr <br />
                  STOUGHTON, MA 02072 <br />
                  United States
                </p>

                <a href="#" className="direction-link">
                  Get Direction <HiArrowUpRight />
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <IoChatbubblesOutline />
              </div>

              <div>
                <h4>Chat with us</h4>
                <p>We are here 24/7 to help</p>
                <a href="mailto:sik6mart@gmail.com" className="contact-link">
                  sik6mart@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <IoCallOutline />
              </div>

              <div>
                <h4>Hotline</h4>
                <p>Mon - Fri: 8am - 4pm</p>
                <a href="tel:+1234567890" className="contact-link">
                  +123 456 7890
                </a>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <h1 className="contact-title">Leave a Message</h1>
            <p className="contact-desc">
              We'd love to hear from you. Our friendly team is always heere to help you.
            </p>

            <form className="contact-form">
              <label>Your name</label>
              <input type="text" />

              <label>Your email</label>
              <input type="email" />

              <label>Subject</label>
              <input type="text" />

              <label>Your message (optional)</label>
              <textarea rows={6}></textarea>

              <button type="submit">SUBMIT</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;