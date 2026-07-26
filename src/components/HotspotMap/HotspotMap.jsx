import "./HotspotMap.css";
import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";

const hotspots = [
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Kolkata",
  "Chennai",
  "Hyderabad",
];

function HotspotMap() {
  return (
    <section className="hotspot">

      <motion.div
        className="hotspot-left"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        <span className="hotspot-tag">
          LIVE HOTSPOTS
        </span>

        <h2>Accident Hotspot Monitoring</h2>

        <p>
          Identify accident-prone areas and help citizens
          travel through safer routes.
        </p>

      </motion.div>

      <motion.div
        className="hotspot-right"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
      >

        {hotspots.map((city, index) => (
          <div className="city-card" key={index}>
            <FaMapMarkerAlt />
            <span>{city}</span>
          </div>
        ))}

      </motion.div>

    </section>
  );
}

export default HotspotMap;