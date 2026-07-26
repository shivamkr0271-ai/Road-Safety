import "./Footer.css";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-grid">

        <div>
          <h2>🚦 Road Safety</h2>

          <p>
            Creating safer roads through awareness,
            AI technology and community action.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>Statistics</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3>Emergency</h3>

          <p>📞 112</p>

          <p>🚑 Ambulance</p>

          <p>🚓 Police</p>
        </div>

        <div>
          <h3>Follow Us</h3>

          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaLinkedin />
            <FaGithub />
          </div>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Road Safety. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;