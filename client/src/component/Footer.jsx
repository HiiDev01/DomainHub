import { FiMail, FiMapPin } from "react-icons/fi";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      
      <div className="newsletter">
        <div className="news-text">
          <h3>Join our newsletter</h3>
          <p>Stay updated with the latest Billscribe news and offers.</p>
        </div>

        <div className="news-input">
          <input type="email" placeholder="Email your email" />
          <button>Subscribe</button>
        </div>
      </div>

      
      <div className="footer-grid">

        <div className="col">
          <h4>About</h4>
          <p>
            Billhub is Nigeria's fastest and most secure identity verification platform.
            We help individuals and businesses verify NIN, BVN, and CAC in seconds.
          </p>
        </div>

        <div className="col">
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="col">
          <h4>Support</h4>
          <ul>
            <li>FAQ</li>
            <li>Help Center</li>
            <li>Contact Us</li>
            <li>Agent Program</li>
          </ul>
        </div>

        <div className="col">
          <h4>Contact</h4>
          <ul className="contact">
            <li><FiMapPin />Lekki, Lagos, Nigeria</li>
            <li><FiMail /> billhubhelp@gmail.com</li>
          </ul>
        </div>

      </div>

      
      <div className="footer-bottom">
        <p>© 2026 Billhub. All rights reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;