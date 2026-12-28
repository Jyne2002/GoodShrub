import { products, formatPrice, SINGLE_CAN_PRICE, DRY_LEAF_CAFFEINE_NOTE, whatsappLink } from './products';
import CountdownZero from './components/CountdownZero';
import TimedImageCarousel from './components/TimedImageCarousel';
import { assortmentPackImages } from './assortment-pack-images';

const teas = products.filter((product) => !product.assortment);
const assortment = products.find((product) => product.id === 'assortment-pack');
const heroCanBadges = {
  'green-tea': 'Certified by Nature. Crafted for Purity...',
  'ceylon-black': 'Born in the Rainforest. Crafted from Award-Winning Ceylon Tea - Lumbini Tea Valley...',
  'da-hong-pao': "A Tea So Precious, World's Most Expensive Tea, Not Measured in Kilos...",
};
const heroCanImages = teas.map(({ id, name }) => ({
  src: `/assets/brand/${id}-can.png`,
  width: 726,
  height: 1369,
  alt: `Good Shrub ${name} can`,
  badge: heroCanBadges[id],
  fetchPriority: 'high',
}));
const storyImages = [
  {
    src: '/assets/brand/home-story-da-hong-pao.jpeg',
    width: 1086,
    height: 1448,
    alt: 'Good Shrub Da Hong Pao can beside a cup of iced tea outdoors',
    loading: 'lazy',
  },
  {
    src: '/assets/brand/home-story-ceylon-black.jpeg',
    width: 1122,
    height: 1402,
    alt: 'Good Shrub Ceylon Black tea outdoors',
    loading: 'lazy',
  },
];
export default function HomePage() {
  return <main className="home-page" id="main">
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-left-pattern" aria-hidden="true" />
      <div className="home-hero-copy">
        <h1 id="home-title"><span>Naturally</span><span>Good Brew</span></h1>
        <div className="home-hero-story">
          <p>Not every drink needs a wellness claim and not every tea needs a ritual. Good Shrub brings you iced tea without the noise: bold tea flavors, real ingredients and refreshingly different.</p>
          <p>We keep it simple. Quality tea, craft brewed in small batches. No artificial sweetness or pretentious blends, just clean, crisp refreshment. Our name is an ode to the tea shrub itself; sustainably grown, full of flavor and naturally good for you.</p>
          <p>We're the antidote to the overwhelming choice of soda alternatives cluttering the shelves. No lofty health claims, no empty promises: only tea that tastes as good as it should, blended by experts.</p>
        </div>
        <p className="home-hero-tagline"><span>All Fizz. No Fuss.</span><br /><span>Just Damn Good Tea.</span></p>
        <div className="home-hero-actions">
          <p className="home-hero-availability">Now available</p>
          <a className="button button-dark" href="/products/">Shop now</a>
        </div>
      </div>
      <div className="home-hero-products">
        <TimedImageCarousel className="home-hero-can" images={heroCanImages} blur interval={3500} />
      </div>
    </section>

    <div className="home-range-background">
      <div className="home-highlights" aria-label="What makes Good Shrub">
        <p><span aria-hidden="true">✳</span> Real tea leaves</p>
        <p><span aria-hidden="true">✳</span> Thoughtfully cold brewed</p>
        <p><span aria-hidden="true">✳</span> Finished with a little fizz</p>
        <p><span aria-hidden="true">✳</span> Best served chilled</p>
      </div>

      <section className="home-claims" aria-label="Nutrition information">
        <div className="assortment-claims-grid">
          <div className="assortment-claim assortment-claim-calories">
            <span className="assortment-claim-value"><CountdownZero /></span>
            <strong className="assortment-claim-label">calories</strong>
          </div>
          <div className="assortment-claim assortment-claim-sugar">
            <span className="assortment-claim-value"><CountdownZero delay={120} /></span>
            <strong className="assortment-claim-label">sugar</strong>
          </div>
          <div className="assortment-claim assortment-claim-sweeteners">
            <span className="assortment-claim-value"><CountdownZero delay={240} /></span>
            <strong className="assortment-claim-label">sweeteners</strong>
          </div>
        </div>
      </section>

      <section className="home-teas home-section" id="our-teas" aria-labelledby="teas-title">
        <div className="home-section-heading">
          <div>
            <h2 id="teas-title">Find your kind of fizz.</h2>
          </div>
        </div>
        <div className="home-tea-grid">
          {teas.map((tea) => {
            const teaHref = `/products/${tea.id}/`;
            return <a className="home-tea-card" key={tea.id} data-product-id={tea.id} href={teaHref} aria-label={`Shop ${tea.name}`} style={{ '--tea-color': tea.color }}>
              <div className="home-tea-art">
                <img src={`/assets/brand/${tea.id}-shop-can.png`} width="265" height="509" alt={`Good Shrub ${tea.name} can`} loading="lazy" />
              </div>
              <span className="home-tea-origin">{tea.origin}</span>
              <div className="home-tea-copy">
                <p className="eyebrow">Sparkling cold brew tea</p>
                <h3>{tea.name}</h3>
                <p>{tea.subtitle}</p>
                <div className="home-tea-footer">
                  <p>{formatPrice(tea.price)} <span>per can</span></p>
                  <span className="button button-light home-tea-card-explore" aria-hidden="true">Shop now</span>
                </div>
              </div>
            </a>;
          })}
        </div>
      </section>
    </div>

    <section className="home-discovery" id="assortment" aria-labelledby="assortment-title">
      <div className="home-discovery-image">
        <TimedImageCarousel className="home-discovery-photo" images={assortmentPackImages} slide interval={3000} />
      </div>
      <div className="home-discovery-copy">
        <p className="eyebrow">The Assortment Pack &middot; 6 &times; 355 ml</p>
        <h2 id="assortment-title">Good things come in six.</h2>
        <p>Try all three brews in one box: two Ceylon Black, two Green Tea, and two Da Hong Pao.</p>
        <div className="home-discovery-prices">
          <p><strong>{formatPrice(assortment.price)}</strong><span>for the six-can box</span></p>
          <p><strong>{formatPrice(SINGLE_CAN_PRICE)}</strong><span>per single can</span></p>
        </div>
        <a className="button button-light" href="/products/assortment-pack/buy/">Explore the Assortment Pack</a>
      </div>
    </section>

    <section className="home-story home-section" id="our-story" aria-labelledby="story-title">
      <figure className="home-story-visual">
        <TimedImageCarousel className="home-story-image" images={storyImages} slide progress interval={5000} />
      </figure>
      <div className="home-story-copy">
        <p className="eyebrow">A long love affair with tea</p>
        <h2 id="story-title">Old-world leaves.<br />A refreshingly new feeling.</h2>
        <p>We come from generations of tea people. Good Shrub is our way of sharing the leaves we love in a form that feels right now: carefully chosen, cold brewed, and made to be enjoyed without a ceremony.</p>
        <p>Just open, pour over ice, and get on with the good stuff.</p>
        <a className="button button-dark home-compact-button" href="/our-story/">Get to know our teas</a>
      </div>
    </section>

    <section className="home-faq home-section" aria-labelledby="faq-title">
      <div className="home-faq-heading">
        <p className="eyebrow">A few quick answers</p>
        <h2 id="faq-title">Good to know.</h2>
      </div>
      <div className="home-faq-list">
        <details>
          <summary>What is sparkling cold brew tea?</summary>
          <p>Tea brewed at a low temperature, then carbonated for a crisp, refreshing finish.</p>
        </details>
        <details>
          <summary>How should I serve it?</summary>
          <p>Chill it well and enjoy straight from the can or poured over ice.</p>
        </details>
        <details>
          <summary>Which teas can I try?</summary>
          <p>Choose from Green Tea, Ceylon Black and Da Hong Pao, or explore all three in the Assortment Pack.</p>
        </details>
        <details>
          <summary>Do your teas contain sugar or sweeteners?</summary>
          <p>Each tea has 0 g sugar and no sweeteners.</p>
        </details>
        <details>
          <summary>How much caffeine is in each tea?</summary>
          <p>In dry tea leaves: Da Hong Pao 2.5%, Green Tea 2.8%, and Ceylon Black Tea 3.8%. {DRY_LEAF_CAFFEINE_NOTE}</p>
        </details>
      </div>
    </section>

    <section className="home-where-to-buy" id="where-to-buy" aria-labelledby="where-to-buy-title">
      <div>
        <p className="eyebrow">Find good tea near you</p>
        <h2 id="where-to-buy-title">On the go.</h2>
        <p>Would you like to see Good Shrub in your store? Get in touch and let us know.</p>
      </div>
      <div className="home-where-to-buy-actions">
        <a className="button button-dark home-compact-button" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Request it for your store</a>
        <a className="button button-dark home-compact-button" href="/contact/">Contact us</a>
        <a className="button button-dark home-compact-button" href="https://www.instagram.com/goodshrub/" target="_blank" rel="noopener noreferrer">Follow @goodshrub</a>
      </div>
    </section>
  </main>;
}
