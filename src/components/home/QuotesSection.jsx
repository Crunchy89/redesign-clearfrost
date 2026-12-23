import Carousel from '../Carousel.jsx';
import { REVIEWS } from '../../data/content.js';

export default function QuotesSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <header className="section-head center reveal">
          <p className="eyebrow">Ervaringen</p>
          <h2 className="display">Wat onze klanten <em>zeggen</em></h2>
          <p className="lead">Ervaringen van bars, hotels, restaurants en eventpartners die dagelijks met Clearfrost werken.</p>
        </header>
        <Carousel
          items={REVIEWS}
          label="Klantreacties"
          className="quotes-carousel reveal"
          trackClassName="quotes"
          ariaLabel="Klantreacties: veeg links of rechts, of gebruik de knoppen"
          prevLabel="Vorige reactie"
          nextLabel="Volgende reactie"
          showDots
          statusClassName="sr-only"
          renderItem={(review) => (
            <figure className="quote carousel-slide" key={review.name}>
              <span className="quote-stars" role="img" aria-label="5 van 5 sterren">★★★★★</span>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption className="quote-footer">
                <img src={review.image} alt="" loading="lazy" width="42" height="42" />
                <span><b>{review.name}</b><span>{review.place}</span></span>
              </figcaption>
            </figure>
          )}
        />
      </div>
    </section>
  );
}
