import "./GoodSamaritan.css";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaHospital,
  FaUserShield,
  FaHandsHelping,
} from "react-icons/fa";

const benefits = [
  {
    icon: <FaShieldAlt />,
    title: "No Police Harassment",
  },
  {
    icon: <FaHospital />,
    title: "Hospital Cannot Refuse Treatment",
  },
  {
    icon: <FaUserShield />,
    title: "Identity Protected",
  },
  {
    icon: <FaHandsHelping />,
    title: "Help Without Fear",
  },
];

function GoodSamaritan() {
  return (
    <section className="gs">

      <motion.div
        className="gs-left"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="tag">Good Samaritan Law</span>

        <h2>Every Citizen Can Save A Life</h2>

        <p>
          The Good Samaritan Law protects people who voluntarily help road
          accident victims. You can assist someone in need without fear of
          unnecessary legal complications.
        </p>

        <button className="gs-btn">
          Know Your Rights
        </button>

      </motion.div>

      <div className="gs-right">

        {benefits.map((item, index) => (

          <motion.div
            key={index}
            className="gs-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.05 }}
          >

            <div className="gs-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default GoodSamaritan;