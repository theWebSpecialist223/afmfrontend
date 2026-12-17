import { Link } from "react-router-dom";
import { FiArrowRight, FiBookOpen, FiHeart, FiUsers } from "react-icons/fi";
import PageHero from "../components/PageHero";
import congregation from "../assets/pictures/image1.jpeg";

const groupBenefits = [
  {
    icon: FiBookOpen,
    title: "Grow in the Word",
    description: "Make space to learn, ask questions, and grow in your understanding of faith.",
  },
  {
    icon: FiHeart,
    title: "Care for one another",
    description: "Share encouragement and prayer as you walk through life together.",
  },
  {
    icon: FiUsers,
    title: "Find your community",
    description: "Build friendships and stay connected beyond the Sunday gathering.",
  },
];

const Cellgroups = () => (
  <div className="page-shell">
    <PageHero
      eyebrow="Life in community"
      title="Faith grows better together."
      description="Cell groups are a way to connect with others, grow in faith, and encourage one another through the week."
    />

    <section className="page-section">
      <div className="page-container cellgroups-intro">
        <div className="cellgroups-image">
          <img src={congregation} alt="The Dunamis church family gathered together" loading="lazy" />
          <span>There is room for you here.</span>
        </div>
        <div className="cellgroups-copy">
          <p className="home-eyebrow"><span className="home-eyebrow-line" />Small groups, lasting connection</p>
          <h2 className="page-heading">A place to be known <em>and grow.</em></h2>
          <p>
            Church is more than a Sunday service. In a cell group, people can
            spend time in fellowship, pray together, and support one another
            as they follow Jesus.
          </p>
          <p>
            Get in touch and we will help you find out how to connect with a group.
          </p>
          <Link to="/contact" className="home-button home-button-blue">
            Ask about cell groups <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>

    <section className="page-section page-section-soft">
      <div className="page-container">
        <div className="page-section-heading">
          <div>
            <p className="home-eyebrow"><span className="home-eyebrow-line" />Why connect</p>
            <h2 className="page-heading">Life is richer <em>together.</em></h2>
          </div>
          <p>Take a step toward deeper community, at a pace that feels right for you.</p>
        </div>
        <div className="page-value-grid">
          {groupBenefits.map(({ icon: Icon, title, description }, index) => (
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
  </div>
);

export default Cellgroups;
