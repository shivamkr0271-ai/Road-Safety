import "./DashboardPreview.css";
import { motion } from "framer-motion";
import {
  FaMapMarkedAlt,
  FaCarCrash,
  FaAmbulance,
  FaChartLine,
} from "react-icons/fa";

function DashboardPreview() {
  return (
    <section className="dashboard-preview">

      <motion.div
        className="dashboard-left"
        initial={{opacity:0,x:-60}}
        whileInView={{opacity:1,x:0}}
      >
        <span className="preview-tag">
          LIVE DASHBOARD
        </span>

        <h2>
          Smart Road Safety Dashboard
        </h2>

        <p>
          Monitor accident hotspots, emergency response,
          AI alerts and safety analytics from one place.
        </p>

        <button>
          Open Dashboard
        </button>

      </motion.div>

      <motion.div
        className="dashboard-right"
        initial={{opacity:0,x:60}}
        whileInView={{opacity:1,x:0}}
      >

        <div className="dashboard-card">

          <div className="small-card">
            <FaMapMarkedAlt />
            <span>Hotspots</span>
          </div>

          <div className="small-card">
            <FaCarCrash />
            <span>Accidents</span>
          </div>

          <div className="small-card">
            <FaAmbulance />
            <span>SOS</span>
          </div>

          <div className="small-card">
            <FaChartLine />
            <span>Analytics</span>
          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default DashboardPreview;