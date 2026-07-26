import "./Features.css";
import { motion } from "framer-motion";
import {
  FaRobot,
  FaMapMarkedAlt,
  FaBell,
  FaAmbulance,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaRobot />,
    title: "AI Detection",
    desc: "Artificial Intelligence detects accident-prone zones before incidents happen.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Smart Navigation",
    desc: "Find the safest route using real-time accident analysis.",
  },
  {
    icon: <FaBell />,
    title: "Instant Alerts",
    desc: "Receive emergency notifications instantly on your device.",
  },
  {
    icon: <FaAmbulance />,
    title: "Emergency SOS",
    desc: "One tap to notify emergency responders and nearby helpers.",
  },
  {
    icon: <FaChartLine />,
    title: "Analytics",
    desc: "Visualize road accident trends with interactive dashboards.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Safety Awareness",
    desc: "Learn traffic rules and Good Samaritan rights with ease.",
  },
];

function Features() {
  return (
    <section className="features">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Smart Features
      </motion.h2>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <motion.div
            className="feature-card"
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -12, scale: 1.03 }}
          >
            <div className="feature-icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Features;