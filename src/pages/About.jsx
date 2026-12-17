import { Link } from "react-router-dom";
import { FiArrowRight, FiHeart, FiUsers, FiCompass } from "react-icons/fi";
import PageHero from "../components/PageHero";

const values = [
  {
    icon: FiHeart,
    title: "Integrity",
    description: "We seek to live with honesty, faithfulness, and care for one another.",
  },
  {
    icon: FiUsers,
    title: "Family",
    description: "We make room for people to belong, grow, and serve together.",
  },
  {
    icon: FiCompass,
    title: "Excellence",
    description: "We bring our best as we serve God and our community.",
  },
];

const About = () => (
  <div className="page-shell">
    <PageHero
      eyebrow="Who we are"
      title="A church shaped by faith, family, and purpose."
      description="AFM in Zimbabwe Dunamis Revival Centre is a community seeking to become the church in God's mind, inspired by the early church and the Great Commission."
    />

    <section className="page-section">
      <div className="page-container">
        <div className="page-intro-row">
          <div>
            <p className="home-eyebrow"><span className="home-eyebrow-line" />Our mission</p>
            <h2 className="page-heading">Growing people.<br /><em>Sending hope.</em></h2>
          </div>
          <div className="page-mission-copy">
            <p>
              We bring people as members, build them up to maturity, train them
              for ministry, and send them out on mission by the help of the
              Holy Spirit.
            </p>
            <Link to="/weekly" className="home-text-link">
              See how to get involved <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="page-value-grid">
          {values.map(({ icon: Icon, title, description }, index) => (
            <article className="page-value-card" key={title}>
              <div className="page-value-top">
                <span className="page-value-icon"><Icon aria-hidden="true" /></span>
                <span>0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="page-band">
      <div className="page-container page-community">
        <div>
          <p className="home-eyebrow home-eyebrow-light">
            <span className="home-eyebrow-line" />Life together
          </p>
          <h2>Faith is lived <em>in community.</em></h2>
          <p>
            Prayer, leadership development, and evangelism are part of how we
            serve and encourage one another as a church.
          </p>
        </div>
        <Link to="/cellgroups" className="home-button home-button-gold">
          Find your community <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  </div>
);

export default About;
