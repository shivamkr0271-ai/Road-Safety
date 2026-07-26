import "./HelpSteps.css";
import { motion } from "framer-motion";
import {
  FaHandsHelping,
  FaPhoneAlt,
  FaFirstAid,
  FaAmbulance,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaHandsHelping />,
    title: "Stay Calm",
    desc: "Ensure your own safety before approaching the accident scene.",
  },
  {
    icon: <FaPhoneAlt />,
    title: "Call 112",
    desc: "Immediately contact emergency services and share the exact location.",
  },
  {
    icon: <FaFirstAid />,
    title: "Provide First Aid",
    desc: "Give basic first aid only if you are trained to do so.",
  },
  {
    icon: <FaAmbulance />,
    title: "Wait for Help",
    desc: "Stay with the victim until the ambulance arrives.",
  },
];

function HelpSteps() {
  return (
    <section className="timeline">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        How To Help An Accident Victim
      </motion.h2>

      <div className="timeline-container">

        {steps.map((step, index) => (

          <motion.div
            className="timeline-item"
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
          >

            <div className="timeline-icon">
              {step.icon}
            </div>

            <div className="timeline-card">

              <span>Step {index + 1}</span>

              <h3>{step.title}</h3>

              <p>{step.desc}</p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default HelpSteps;