import { Link } from "react-router-dom";
import { FiArrowRight, FiClock } from "react-icons/fi";
import PageHero from "../components/PageHero";
import { weeklyTime } from "../constants";

const Weekly = () => (
  <div className="page-shell">
    <PageHero
      eyebrow="Worship through the week"
      title="There is a place for you in our week."
      description="Join us for worship, prayer, fellowship, and time together as a church family."
    />

    <section className="page-section">
      <div className="page-container">
        <div className="page-section-heading">
          <div>
            <p className="home-eyebrow"><span className="home-eyebrow-line" />Weekly gatherings</p>
            <h2 className="page-heading">Our church <em>program</em></h2>
          </div>
          <p>We would be glad to welcome you to any of our gatherings.</p>
        </div>

        <div className="weekly-schedule">
          {weeklyTime.map(({ day, time, service }, index) => (
            <article className={`weekly-schedule-row${index < 2 ? " weekly-schedule-sunday" : ""}`} key={`${day}-${service}`}>
              <span className="weekly-schedule-day">{day}</span>
              <h3>{service}</h3>
              <span className="weekly-schedule-time"><FiClock aria-hidden="true" />{time}</span>
            </article>
          ))}
        </div>
        <div className="weekly-note">
          <p>Have a question about a gathering?</p>
          <Link to="/contact" className="home-text-link">
            Get in touch <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);

export default Weekly;
