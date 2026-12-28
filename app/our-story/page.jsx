import { products } from '../products';

export const metadata = {
  title: 'Our Story | Good Shrub',
  description: 'The story, craft, tea origins, and ideas behind Good Shrub sparkling iced tea.',
};

const promises = [
  'Hand rolled and picked',
  'Small batch brews',
  'Natural energy boost',
  'Zero additives or nasties',
  'Rich in antioxidants',
  'Sustainably sourced',
];

const reasons = [
  'As the world grows more health conscious, maintaining a healthy lifestyle is increasingly challenging alongside everything else life throws your way. Good Shrub aims to ease some of that stress with a guilt-free, high-quality beverage that is flavourful and good for you.',
  'Driven by decades of tea-making experience, we bring you a no-frills, no-nonsense, no-stress iced tea. The intricate art of tea can feel like a barrier; we take the worry out of your hands with an already perfect brew that is ready to drink.',
  'We also aim to serve people looking to reduce or stop drinking alcohol. As younger generations move away from alcohol, we want anyone considering that lifestyle change to know that great alternatives are available.',
];

const differences = [
  {
    title: 'Purveyors of quality ingredients',
    text: 'Choosing our carbonated teas means enjoying more than a beverage: it means experiencing years of tea expertise. Specialists select some of the best teas available globally. With extensive experience sourcing unique leaves and blends, they bring together fine ingredients for exceptional taste and quality in every sip, approved by expert tasters.',
  },
  {
    title: 'A truly simple beverage',
    text: 'Drink makers constantly chase convoluted flavours and complex gimmicks while promising to solve all manner of health issues. We offer a simple beverage that takes the guesswork out of choosing a drink. Make a quick decision and get on with your day, knowing you made the right choice.',
  },
  {
    title: 'Perfectly brewed tea',
    text: 'Tea, much like coffee, has an intricate brewing process that is still unfamiliar to many people in the West. We want to demystify it with a perfectly brewed, ready-to-drink tea, making this remarkable beverage more accessible and introducing a whole new world of flavour.',
  },
  {
    title: 'Convenient, not compromise',
    text: 'Convenience should not come at the cost of quality. We want people to choose quickly and confidently, with a product that reflects their goals and values instead of unhealthy products or unsustainable practices.',
  },
];

const teaProfiles = [
  {
    id: 'green-tea',
    name: 'Green Tea',
    title: 'A classic Chinese Chunmee Green',
    marketName: 'Chunmee Small Leaf Green Tea',
    description: 'Grown 500 metres above sea level in the Golden Triangle region, this green tea has a smooth chestnut flavour. Its glossy, tightly rolled leaves make a bright green brew that is fresh and rich, with a brisk, sweet aftertaste that lingers.',
    source: ['Jiangxi Province, China', 'Green Tea Golden Triangle', 'Rainforest grown'],
    style: 'Traditional, slender, tightly rolled, and lustrous.',
    craft: 'From prized small-leaf tea cultivars.',
    tasting: 'Smooth chestnut flavour; fresh, rich, brisk, and sweet, with a lingering aftertaste.',
  },
  {
    id: 'da-hong-pao',
    name: 'Da Hong Pao',
    title: 'The world’s most exclusive Oolong',
    marketName: 'Rare Leaf Wuyi Rock Oolong Blend',
    description: 'Roasted and rich with natural energy, this rare tea from China’s Wuyi Mountains is usually reserved for rituals and collectors. Now it is cold brewed and gently sparkling for a clean, luxurious brew on the go.',
    source: ['South East China', 'Zheng Yan, Wuyi Mountains', 'Wuyi Mountains, Fujian Province, China', 'Mountain grown'],
    style: 'Traditional, heavily oxidized rock oolong.',
    craft: 'Artisan produced in limited quantities.',
    tasting: 'Roasted and rich, with a clean finish and a gentle sparkle.',
  },
  {
    id: 'ceylon-black',
    name: 'Ceylon Black',
    title: 'Grown in a rich tropical rainforest',
    marketName: 'Lumbini Valley Black Tea',
    description: 'Bold, smooth, and naturally flavour-rich, this tea brings together the purity of Sri Lanka’s Lumbini Valley with a refreshing sparkle. Its slow-release infusion reveals layered complexity, strength, and a remarkable aroma in every sip.',
    source: ['South West Sri Lanka', 'UNESCO Sinharaja Rainforest', 'Estate bordering the Sinharaja Rainforest, Sri Lanka', 'Rainforest grown'],
    style: 'Traditional, low-grown, and hand-plucked.',
    craft: 'Handcrafted in limited batches.',
    tasting: 'Bold and smooth, with layered complexity, strength, and a remarkable aroma.',
  },
];

const nutrition = [
  ['Calories', '0 kcal'],
  ['Ingredients', '3'],
  ['Total fat', '0 g'],
  ['Sodium', '0 g'],
  ['Total carbohydrate', '0 g'],
  ['Total sugar', '0 g'],
];

const comparisonRows = [
  ['Tea content', '100% brewed, single-origin tea', 'Low tea content or tea extracts', 'No tea content'],
  ['Sugar level', 'Zero sugar', 'Medium to high sugar', 'High sugar'],
  ['Added flavours', 'No added flavours', 'Artificial or “nature-identical” flavours', 'Artificial flavours'],
  ['Origin transparency', 'Single-origin, fully traceable', 'Generally blended', 'Not applicable'],
  ['Health perception', 'Clean, natural, and wellness oriented', 'Moderately healthy perception', 'Poor health perception'],
  ['Target consumer', 'Health-conscious, urban professionals', 'Mass-market consumers', 'Mass-market, price-driven consumers'],
  ['Taste experience', 'Authentic tea taste and refreshing sparkle', 'Mass-market consumers', 'Mass-market, price-driven consumers'],
  ['Market positioning', 'Premium and modern', 'Mid-range', 'Low to mid-range'],
];

const storySections = [
  { id: 'the-why', label: 'Our Story', detail: 'The Why?' },
  { id: 'why-different', label: 'Why GoodShrub?', detail: 'Why We Are Different?' },
  { id: 'our-craft', label: 'Benefits', detail: 'Why Drink GoodShrub?' },
  { id: 'our-teas', label: 'Our Teas', detail: 'Green Tea, Da Hong Pao & Ceylon Black' },
  { id: 'comparison', label: 'Compare Us', detail: 'How Do We Differ From Others?' },
];

export default function OurStoryPage() {
  return <main id="main" className="our-story-page">
    <section className="story-section story-why" id="the-why" aria-labelledby="story-why-title">
      <figure className="story-why-visual">
        <img src="/assets/brand/our-story-ceylon-black-hero.webp" width="1200" height="1500" alt="A chilled Good Shrub Ceylon Black tea can in warm sunlight" />
      </figure>
      <div className="story-why-content">
        <div className="story-section-heading">
          <h1 id="story-why-title">The Why?</h1>
          <h2 className="story-section-subtitle">Why GoodShrub Exists</h2>
        </div>
        <div className="story-reasons-grid">
          {reasons.map((reason, index) => <article key={reason}>
            <span className="story-card-number" aria-hidden="true">0{index + 1}</span>
            <p>{reason}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="story-quick-nav-wrap" aria-labelledby="story-quick-nav-title">
      <div className="policy-card story-quick-nav">
        <div className="story-quick-nav-heading">
          <p className="eyebrow">On this page</p>
          <h2 id="story-quick-nav-title">Quick navigation</h2>
        </div>
        <nav aria-label="Our Story sections">
          <ul className="policy-toc story-toc">
            {storySections.map((section, index) => <li key={section.id}>
              <a href={`#${section.id}`}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span className="story-toc-label">{section.label} <small>({section.detail})</small></span>
              </a>
            </li>)}
          </ul>
        </nav>
      </div>
    </section>

    <section className="story-difference" id="why-different" aria-labelledby="story-difference-title">
      <div className="story-section-heading">
        <h2 id="story-difference-title">Why We Are Different?</h2>
        <h3 className="story-section-subtitle">Sparkling Tea. Nothing to Hide.</h3>
      </div>
      <div className="story-difference-grid">
        {differences.map((item, index) => <article key={item.title}>
          <span className="story-card-number">0{index + 1}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}
      </div>
    </section>

    <section className="story-craft" id="our-craft" aria-labelledby="story-craft-title">
      <div className="story-craft-copy">
        <h2 id="story-craft-title">Why Drink GoodShrub?</h2>
        <h3 className="story-section-subtitle">Refreshment Without Compromise</h3>
        <p>Our slow-brew process maximises the flavours of the leaf using only purified water, then finishes with fizz for extra refreshment and a pure taste.</p>
        <p className="story-craft-note">Craft-brewed iced tea. Small batches. Hand rolled and picked.</p>
      </div>
      <div className="story-craft-highlight">
        <div className="story-can-graphic" role="img" aria-label="100 percent craft brewed iced tea">
          <svg viewBox="0 0 247 447" aria-hidden="true" focusable="false">
            <path d="M41 8h165a12 12 0 0 1 12 12v9l17 31c4 8 6 16 6 24v301c0 9-3 17-8 24l-13 18c-4 5-10 8-17 8H43c-7 0-13-3-17-8l-13-18c-5-7-8-15-8-24V84c0-8 2-16 6-24l18-31v-9A12 12 0 0 1 41 8Z" fill="#18271d" />
          </svg>
          <span className="story-can-graphic-number" aria-hidden="true">100</span>
          <span className="story-can-graphic-percent" aria-hidden="true">%</span>
          <span className="story-can-graphic-words" aria-hidden="true">Craft<br />Brewed<br />Iced Tea</span>
        </div>
        <div className="story-craft-stats" aria-label="Good Shrub tea facts">
          <div><strong>0</strong><span>Calories</span></div>
          <div><strong>3</strong><span>Ingredients</span></div>
        </div>
      </div>
      <ul className="story-craft-promises">
        {promises.map((promise) => <li key={promise}><span aria-hidden="true">✿</span>{promise}</li>)}
      </ul>
    </section>

    <section className="story-section story-teas" id="our-teas" aria-label="Green Tea, Da Hong Pao, and Ceylon Black">
      <div className="story-tea-grid">
        {teaProfiles.map((tea) => {
          const product = products.find((item) => item.id === tea.id);
          return <article className="story-tea-card" id={tea.id} key={tea.id} style={{ '--story-tea-color': product?.color ?? '#e3eadc' }}>
            <div className="story-tea-art">
              <img src={`/assets/brand/${tea.id}-shop-can.png`} alt={`Good Shrub ${tea.name} can`} loading="lazy" />
            </div>
            <div className="story-tea-copy">
              <p className="eyebrow">{tea.title}</p>
              <h2>{tea.name}</h2>
              <p className="story-tea-market-name">{tea.marketName}</p>
              <p>{tea.description}</p>
              <dl className="story-tea-facts">
                <div><dt>Single Origin Source</dt><dd>{tea.source.map((detail) => <span key={detail}>{detail}</span>)}</dd></div>
                <div><dt>Style</dt><dd>{tea.style}</dd></div>
                <div><dt>Craft</dt><dd>{tea.craft}</dd></div>
                <div><dt>Tea Tasting Notes</dt><dd>{tea.tasting}</dd></div>
                <div><dt>Caffeine in dry tea leaves</dt><dd>{product?.details.caffeine.dryLeafPercent}</dd></div>
              </dl>
              {tea.id === 'green-tea' && <p className="story-tea-certification">* Rainforest Alliance Certified Since 2008.</p>}
              <div className="story-tea-footer">
                <a className="button button-dark" href={`/products/${tea.id}/`}>Shop {tea.name}</a>
              </div>
              <div className="story-nutrition">
                <h4>Nutritional Facts <span>per one can serving</span></h4>
                <dl>
                  {nutrition.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl>
              </div>
            </div>
          </article>;
        })}
      </div>
      <p className="story-caffeine-note">The caffeine content in the finished sparkling cold-brew beverage will be considerably lower.</p>
    </section>

    <section className="story-section story-comparison" id="comparison" aria-labelledby="story-comparison-title">
      <div className="story-section-heading">
        <h2 id="story-comparison-title">How Do We Differ From Others?</h2>
        <h3 className="story-section-subtitle">See The Difference</h3>
        <p>Comparison shown as listed in the brochure.</p>
      </div>
      <div className="story-comparison-grid" role="group" aria-label="Good Shrub, conventional cold brew tea and soft drink comparison">
        {[
          { name: 'Good Shrub cold brew tea', label: 'Our tea', featured: true },
          { name: 'Conventional Iced Teas', label: 'Common alternative' },
          { name: 'Carbonated soft drinks', label: 'Common alternative' },
        ].map((brand, brandIndex) => <article className={`story-compare-card${brand.featured ? ' is-featured' : ''}`} key={brand.name}>
          <header className="story-compare-card-heading">
            <span className="story-compare-kicker">0{brandIndex + 1} <span aria-hidden="true">/</span> {brand.label}</span>
            <h3>{brand.name}</h3>
          </header>
          <dl className="story-compare-list">
            {comparisonRows.map(([label, ...values]) => <div key={label}>
              <dt>{label}</dt>
              <dd>{values[brandIndex]}</dd>
            </div>)}
          </dl>
        </article>)}
      </div>
      <a className="button button-dark story-shop-all" href="/products/">Explore all teas</a>
    </section>
  </main>;
}
