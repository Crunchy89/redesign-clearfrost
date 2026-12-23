import Button from './Button.jsx';

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="container page-hero-inner">
        <div className="page-hero-content">
          <p className="eyebrow">404</p>
          <h1 className="display">Deze pagina <em>bestaat niet</em>.</h1>
          <p className="lead">De link klopt niet meer of de pagina is verplaatst. Gebruik het menu of ga terug naar de homepagina.</p>
          <div className="hero-actions">
            <Button href="/">Naar home</Button>
            <Button href="/ice/" variant="outline">Bekijk assortiment</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
