import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import PageHero from "../components/PageHero";
import useChurchEvents from "../hooks/useChurchEvents";
import { formatEventDate, parseEventDate } from "../utils/eventDates";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Calendar = () => {
  const [month, setMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const { events, loading, error } = useChurchEvents();
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const monthLabel = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(month);
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const slotCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
  const eventsForMonth = events
    .map((event) => ({ ...event, parsedDate: parseEventDate(event.date) }))
    .filter(({ parsedDate }) => (
      parsedDate &&
      parsedDate.getFullYear() === year &&
      parsedDate.getMonth() === monthIndex
    ));

  const changeMonth = (amount) => {
    setMonth((currentMonth) => (
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + amount, 1)
    ));
  };

  return (
    <div className="page-shell">
      <PageHero
        eyebrow="Dates to remember"
        title="Stay connected to church life."
        description="See what's coming up and make time to gather with the Dunamis family."
      />
      <section className="page-section">
        <div className="page-container">
          <div className="calendar-toolbar">
            <div>
              <p className="home-eyebrow"><span className="home-eyebrow-line" />Church calendar</p>
              <h2 className="page-heading">{monthLabel}</h2>
            </div>
            <div className="calendar-controls" aria-label="Change calendar month">
              <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">
                <FiArrowLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => changeMonth(1)} aria-label="Next month">
                <FiArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>

          {error && <p className="page-message page-message-error" role="alert">{error}</p>}
          {loading && <p className="page-message" role="status">Loading calendar events...</p>}

          <div className="calendar-grid" aria-label={`${monthLabel} calendar`}>
            {weekDays.map((day) => (
              <div className="calendar-weekday" key={day}>{day}</div>
            ))}
            {Array.from({ length: slotCount }, (_, slot) => {
              const day = slot - firstWeekday + 1;
              if (day < 1 || day > daysInMonth) {
                return <div className="calendar-day calendar-day-empty" key={`empty-${slot}`} aria-hidden="true" />;
              }

              const date = new Date(year, monthIndex, day);
              const dayEvents = eventsForMonth.filter(({ parsedDate }) => parsedDate.getDate() === day);
              return (
                <div
                  className={`calendar-day${dayEvents.length ? " has-events" : ""}`}
                  key={day}
                  aria-label={`${formatEventDate(date, { weekday: "long" })}${dayEvents.length ? `, ${dayEvents.length} event${dayEvents.length > 1 ? "s" : ""}` : ""}`}
                >
                  <span className="calendar-day-number">{day}</span>
                  {dayEvents.slice(0, 2).map((event, index) => (
                    <span className="calendar-day-event" key={event.id ?? `${event.name}-${index}`}>
                      {event.name || "Church gathering"}
                    </span>
                  ))}
                  {dayEvents.length > 2 && (
                    <span className="calendar-more-events">+{dayEvents.length - 2} more</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="calendar-agenda">
            <div className="page-section-heading">
              <div>
                <p className="home-eyebrow"><span className="home-eyebrow-line" />This month</p>
                <h2 className="page-subheading">On the <em>calendar</em></h2>
              </div>
              <Link to="/events" className="home-text-link">
                All events <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            {!loading && !error && eventsForMonth.length === 0 && (
              <p className="page-message">No events are listed for this month yet.</p>
            )}
            {eventsForMonth
              .sort((first, second) => first.parsedDate - second.parsedDate)
              .map((event, index) => (
                <article className="calendar-agenda-item" key={event.id ?? `${event.date}-${event.name}-${index}`}>
                  <time dateTime={String(event.date ?? "")}>{formatEventDate(event.date)}</time>
                  <div>
                    <h3>{event.name || "Church gathering"}</h3>
                    <p>{event.description || "More details will be shared soon."}</p>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calendar;
