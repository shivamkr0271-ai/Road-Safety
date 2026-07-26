import "./SOSBanner.css";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaAmbulance, FaMapMarkerAlt } from "react-icons/fa";

function SOSBanner() {
  return (
    <section className="sos">

      <motion.div
        className="sos-box"
        initial={{ opacity: 0, scale: .9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: .7 }}
      >

        <div className="ambulance">
          <FaAmbulance />
        </div>

        <div className="sos-content">

          <span className="emergency-tag">
            🚨 EMERGENCY RESPONSE
          </span>

          <h2>Need Immediate Help?</h2>

          <p>
            Call India's Emergency Helpline (112) and share your live
            location for faster assistance.
          </p>

          <div className="buttons">

            <a href="tel:112" className="call-btn">
              <FaPhoneAlt />
              Call 112
            </a>

            <button className="location-btn">
              <FaMapMarkerAlt />
              Share Location
            </button>

          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default SOSBanner;