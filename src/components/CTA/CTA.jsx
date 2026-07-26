import "./CTA.css";
import { FaArrowRight } from "react-icons/fa";

function CTA() {
  return (
    <section className="cta">
      <div className="cta-content">
        <h2>Together We Can Save Lives</h2>

        <p>
          Join our mission to make roads safer through awareness,
          technology, and community support.
        </p>

        <button className="cta-btn">
          Get Started
          <FaArrowRight />
        </button>
      </div>
    </section>
  );
}

export default CTA;