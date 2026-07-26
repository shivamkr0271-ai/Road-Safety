import "./IndiaMap.css";
import { motion } from "framer-motion";
import {
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaExclamationTriangle,
} from "react-icons/fa";

const cities = [
  { name: "Delhi", level: "High Risk" },
  { name: "Mumbai", level: "Medium Risk" },
  { name: "Bengaluru", level: "Medium Risk" },
  { name: "Kolkata", level: "High Risk" },
  { name: "Hyderabad", level: "Low Risk" },
  { name: "Chennai", level: "Medium Risk" },
];

function IndiaMap() {
  return (
    <section className="india-map">

      <motion.div
        className="map-left"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="map-tag">
          LIVE MONITORING
        </span>

        <h2>Road Accident Hotspots</h2>

        <p>
          Monitor accident-prone cities and identify areas where
          additional road safety measures are required.
        </p>

        <button className="map-btn">
          <FaMapMarkedAlt />
          View Dashboard
        </button>

      </motion.div>

      <motion.div
        className="map-right"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >

        {cities.map((city, index) => (
          <div className="city-box" key={index}>

            <FaMapMarkerAlt className="marker" />

            <div>
              <h3>{city.name}</h3>

              <p>
                <FaExclamationTriangle />
                {city.level}
              </p>
            </div>

          </div>
        ))}

      </motion.div>

    </section>
  );
}

export default IndiaMap;