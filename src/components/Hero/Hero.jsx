import "./Hero.css";
import { motion } from "framer-motion";
import { FaArrowRight, FaShieldAlt, FaAmbulance } from "react-icons/fa";
import heroImage from "../../assets/images/hero-road.jpg";

function Hero() {
  return (
    <section
  className="hero"
  style={{
    backgroundImage: `url(${heroImage})`,
  }}
>

  <div className="hero-stats">

<div>

<h3>1.77L+</h3>

<p>Lives Lost</p>

</div>

<div>

<h3>4.6L+</h3>

<p>Accidents</p>

</div>

<div>

<h3>24×7</h3>

<p>Emergency</p>

</div>

</div>

      <div className="overlay"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="badge">
          🚦 AI Powered Road Safety Platform
        </span>

        <h1>
          Making Every
          <span> Journey Safer</span>
        </h1>

        <p>
          Protect lives through Artificial Intelligence,
          Smart Emergency Response and Road Safety Awareness.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Explore Platform
            <FaArrowRight />
          </button>

          <button className="secondary-btn">
            Learn More
          </button>

        </div>

        <div className="hero-cards">

          <div className="mini-card">
            <FaShieldAlt />
            <span>AI Protection</span>
          </div>

          <div className="mini-card">
            <FaAmbulance />
            <span>Emergency SOS</span>
          </div>

        </div>

      </motion.div>

    </section>
  );
}

<div className="scroll-indicator">

↓

</div>

export default Hero;