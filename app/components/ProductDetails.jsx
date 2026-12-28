import { products } from '../products';

export default function ProductDetails({ product }) {
  if (product.assortment) {
    return <section className="product-details" aria-labelledby={`product-details-${product.id}`}>
      <div className="product-details-story">
        <p className="eyebrow">Pack contents</p>
        <h2 id={`product-details-${product.id}`}>Good things come in six.</h2>
        <p>The Assortment Pack brings together Green Tea, Ceylon Black, and Da Hong Pao, with two cans of each.</p>
      </div>
      <div className="product-details-card">
        <h3>Inside the Assortment Pack</h3>
        <dl className="product-details-list">
          {product.assortment.map(({ id, quantity }) => {
            const tea = products.find((item) => item.id === id);
            return tea && <div key={id}>
              <dt><a href={`/products/${tea.id}/`}>{tea.name}</a></dt>
              <dd>{quantity} cans</dd>
            </div>;
          })}
        </dl>
        <p>Visit each tea’s product page for its ingredients and product information.</p>
        <h3>Caffeine content in dry tea leaves</h3>
        <dl className="product-details-list">
          {product.assortment.map(({ id }) => {
            const tea = products.find((item) => item.id === id);
            return tea && <div key={id}>
              <dt>{tea.name}</dt>
              <dd>{tea.details.caffeine.dryLeafPercent}</dd>
            </div>;
          })}
        </dl>
        <p>{products.find((item) => item.id === product.assortment[0]?.id)?.details.caffeine.note}</p>
      </div>
    </section>;
  }

  const { details } = product;

  return <section className="product-details" aria-labelledby={`product-details-${product.id}`}>
    <div className="product-details-story">
      <p className="eyebrow">Origin &amp; craft</p>
      <h2 id={`product-details-${product.id}`}>A tea with a sense of place</h2>
      {details.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
    <div className="product-details-card">
      <section className="product-ingredients" aria-labelledby={`ingredients-${product.id}`}>
        <div className="product-ingredients-heading">
          <div>
            <p className="eyebrow">Inside the can</p>
            <h3 id={`ingredients-${product.id}`}>The good stuff, inside.</h3>
          </div>
          <span className="product-ingredients-count" aria-hidden="true">
            <strong>{String(details.ingredients.length).padStart(2, '0')}</strong>
            <small>{details.ingredients.length === 1 ? 'ingredient' : 'ingredients'}</small>
          </span>
        </div>
        <ul className="product-ingredients-list">
          {details.ingredients.map((ingredient, index) => <li key={`${ingredient}-${index}`}>
            <span className="product-ingredient-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span>{ingredient}</span>
          </li>)}
        </ul>
      </section>
      <h3>Product information</h3>
      <dl className="product-details-list">
        <div>
          <dt>Net contents</dt>
          <dd>{details.netContents}</dd>
        </div>
        <div>
          <dt>Caffeine content in dry tea leaves</dt>
          <dd>{details.caffeine.dryLeafPercent}</dd>
        </div>
      </dl>
      <p>{details.caffeine.note}</p>
      <section className="nutrition-panel" aria-labelledby={`nutrition-${product.id}`}>
        <h3 id={`nutrition-${product.id}`}>Nutrition highlights <span>per 12 fl oz can</span></h3>
        <dl>
          {details.nutritionHighlights.map(({ label, value }) => <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>)}
        </dl>
      </section>
      <h3>Cold-brew process</h3>
      {details.brewing.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <h3>Quality highlights</h3>
      <ul className="product-quality-list">
        {details.qualityHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
    </div>
  </section>;
}
