import "./Statistics.css";
import { motion } from "framer-motion";
import {
  FaCarCrash,
  FaHeartbeat,
  FaAmbulance,
  FaUsers,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaCarCrash />,
    number: "4.6 Lakh+",
    title: "Road Accidents",
  },
  {
    icon: <FaHeartbeat />,
    number: "1.77 Lakh+",
    title: "Deaths Every Year",
  },
  {
    icon: <FaAmbulance />,
    number: "24×7",
    title: "Emergency Support",
  },
  {
    icon: <FaUsers />,
    number: "80%",
    title: "Lives Can Be Saved",
  },
];

function Statistics() {
  return (
    <section className="statistics">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Road Safety Statistics
      </motion.h2>

      <div className="stats-grid">

        {stats.map((item, index) => (

          <motion.div
            className="stat-card"
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{
              scale: 1.05,
              y: -10,
            }}
          >

            <div className="stat-icon">
              {item.icon}
            </div>

            <h3>{item.number}</h3>

            <p>{item.title}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Statistics;