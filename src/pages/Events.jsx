import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import PageHero from "../components/PageHero";
import useChurchEvents from "../hooks/useChurchEvents";
import { formatEventDate, parseEventDate } from "../utils/eventDates";

const Events = () => {
  const { events, loading, error } = useChurchEvents();
  const sortedEvents = [...events].sort((first, second) => {
    const firstDate = parseEventDate(first.date);
    const secondDate = parseEventDate(second.date);
    if (!firstDate) return 1;
    if (!secondDate) return -1;
    return firstDate - secondDate;
  });

  return (
    <div className="page-shell">
      <PageHero
        eyebrow="Gather with us"
        title="Make room for what matters."
        description="Find a moment to worship, connect, and grow with the Dunamis church family."
      />
      <section className="page-section">
        <div className="page-container">
          <div className="page-section-heading">
            <div>
              <p className="home-eyebrow"><span className="home-eyebrow-line" />Church life</p>
              <h2 className="page-heading">Upcoming <em>events</em></h2>
            </div>
            <Link to="/calendar" className="home-text-link">
              Open the calendar <FiArrowRight aria-hidden="true" />
            </Link>
          </div>

          {loading && (
            <p className="page-message" role="status">Loading church events...</p>
          )}
          {error && (
            <p className="page-message page-message-error" role="alert">{error}</p>
          )}
          {!loading && !error && sortedEvents.length === 0 && (
            <div className="page-empty-state">
              <span className="page-empty-icon"><FiCalendar aria-hidden="true" /></span>
              <h3>Nothing on the calendar just yet.</h3>
              <p>Check back soon for updates, or get in touch with the church.</p>
              <Link to="/contact" className="home-text-link">
                Contact us <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          )}
          {!loading && !error && sortedEvents.length > 0 && (
            <div className="events-grid">
              {sortedEvents.map((event, index) => (
                <article className="event-card" key={event.id ?? `${event.date}-${event.name}-${index}`}>
                  <div className="event-card-date">
                    <FiCalendar aria-hidden="true" />
                    <time dateTime={String(event.date ?? "")}>{formatEventDate(event.date)}</time>
                  </div>
                  <h3>{event.name || "Church gathering"}</h3>
                  <p>{event.description || "More details will be shared soon."}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Events;
