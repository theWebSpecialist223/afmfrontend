const PageHero = ({ eyebrow, title, description }) => (
  <section className="page-hero">
    <div className="page-hero-inner">
      <p className="home-eyebrow home-eyebrow-light">
        <span className="home-eyebrow-line" />
        {eyebrow}
      </p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
    <span className="page-hero-orb" aria-hidden="true" />
  </section>
);

const requiredText = (props, name, componentName) => {
  if (typeof props[name] !== "string" || !props[name].trim()) {
    return new Error(`${componentName} requires a non-empty ${name} string.`);
  }
  return null;
};

PageHero.propTypes = {
  eyebrow: requiredText,
  title: requiredText,
  description: requiredText,
};

export default PageHero;
