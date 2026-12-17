import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiCalendar, FiClock, FiHeart, FiUsers } from "react-icons/fi";
import congregation from "../assets/pictures/image1.jpeg";
import pastor from "../assets/pictures/dunamis-pastor.jpg";

const pathways = [
  {
    icon: FiHeart,
    title: "Grow in faith",
    description: "Discover what we believe and the heart behind our church family.",
    link: "/about",
    linkText: "Get to know us",
  },
  {
    icon: FiUsers,
    title: "Find your people",
    description: "Build meaningful connections and grow together in a cell group.",
    link: "/cellgroups",
    linkText: "Explore cell groups",
  },
  {
    icon: FiCalendar,
    title: "Be part of the week",
    description: "There is always a place to worship, pray, learn, and serve.",
    link: "/weekly",
    linkText: "See our weekly program",
  },
];

const Home = () => (
  <div className="home-page">
    <section className="home-hero" aria-labelledby="home-title">
      <img className="home-hero-image" src={congregation} alt="The Dunamis church family gathered in worship" />
      <div className="home-hero-shade" />
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <p className="home-eyebrow home-eyebrow-light">
            <span className="home-eyebrow-line" />
            AFM in Zimbabwe · Dunamis Revival Centre
          </p>
          <h1 id="home-title">
            A place to belong.
            <span>A faith to live.</span>
          </h1>
          <p className="home-hero-description">
            We are a church family learning to live for Jesus, grow in faith,
            and bring hope to the people around us.
          </p>
          <div className="home-hero-actions">
            <Link to="/contact" className="home-button home-button-gold">
              Plan your visit <FiArrowUpRight aria-hidden="true" />
            </Link>
            <Link to="/about" className="home-text-link home-text-link-light">
              Discover Dunamis <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <aside className="home-service-card" aria-label="Sunday service details">
          <span className="home-service-icon"><FiClock aria-hidden="true" /></span>
          <p className="home-service-kicker">You are welcome here</p>
          <h2>Let’s worship together.</h2>
          <div className="home-service-time">
            <span>Sunday</span>
            <strong>9:00 AM</strong>
          </div>
          <Link to="/weekly" className="home-service-link">
            View weekly program <FiArrowRight aria-hidden="true" />
          </Link>
        </aside>
      </div>
      <a href="#welcome" className="home-scroll-cue" aria-label="Scroll to discover more">
        <span />
      </a>
    </section>

    <section className="home-welcome" id="welcome">
      <div className="home-welcome-inner">
        <div className="home-pastor-image">
          <img src={pastor} alt="A Dunamis pastor in prayer" loading="lazy" />
          <div className="home-image-caption">
            <span>Faith</span>
            <span>·</span>
            <span>Family</span>
            <span>·</span>
            <span>Purpose</span>
          </div>
        </div>
        <div className="home-welcome-copy">
          <p className="home-eyebrow"><span className="home-eyebrow-line" />Welcome to Dunamis</p>
          <h2>Church is more than a place. <em>It’s people.</em></h2>
          <p>
            At Dunamis Revival Centre, we believe every person has a place in
            God’s family. Come as you are, meet people who care, and discover
            a faith that carries into everyday life.
          </p>
          <p>
            Whether you are new to church or finding your way back, we would
            love to welcome you.
          </p>
          <Link to="/about" className="home-text-link">
            Learn about our church <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>

    <section className="home-foundation" aria-label="Our foundation">
      <div className="home-foundation-inner">
        <p className="home-eyebrow home-eyebrow-light">
          <span className="home-eyebrow-line" />Our foundation
        </p>
        <span className="home-quote-mark" aria-hidden="true">“</span>
        <blockquote>
          <p>Our lives and our church are built on Jesus Christ.</p>
          <cite>1 Corinthians 3:11 · Matthew 16:18</cite>
        </blockquote>
        <Link to="/about" className="home-foundation-link">
          Built on Christ <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>

    <section className="home-pathways-section">
      <div className="home-section-heading">
        <div>
          <p className="home-eyebrow"><span className="home-eyebrow-line" />Take your next step</p>
          <h2>There’s a place for you <em>here.</em></h2>
        </div>
        <p>Faith grows in community. Find a way to connect, take part, and make Dunamis your home.</p>
      </div>
      <div className="home-pathways">
        {pathways.map(({ icon: Icon, title, description, link, linkText }, index) => (
          <article className="home-pathway-card" key={title}>
            <div className="home-pathway-top">
              <span className="home-pathway-icon"><Icon aria-hidden="true" /></span>
              <span className="home-pathway-number">0{index + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <Link to={link} className="home-pathway-link">
              {linkText} <FiArrowRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>

    <section className="home-visit">
      <div className="home-visit-inner">
        <div>
          <p className="home-eyebrow home-eyebrow-light">
            <span className="home-eyebrow-line" />Your seat is waiting
          </p>
          <h2>We’d love to see you <em>this Sunday.</em></h2>
          <p>Come worship with us and experience the warmth of the Dunamis family.</p>
        </div>
        <Link to="/contact" className="home-button home-button-gold">
          Plan your visit <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  </div>
);

export default Home;
