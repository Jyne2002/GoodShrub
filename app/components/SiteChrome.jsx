import { products, whatsappLink } from '../products';
import CartIconLink from './CartIconLink';
import ProductMenu from './ProductMenu';

const teaMenuItems = [
  { id: 'all-products', name: 'All products', href: '/products/' },
  {
    id: 'individual-teas',
    name: 'Individual teas',
    items: products.filter(({ assortment }) => !assortment).map(({ id, name }) => ({ id, name, href: `/products/${id}/` })),
  },
  { id: 'assortment-pack', name: 'Assortment pack', href: '/#assortment' },
];

export function Header() {
  return <header className="site-header">
    <a className="brand" href="/" aria-label="Good Shrub home"><img src="/assets/brand/goodshrub-logo.png" width="403" height="48" alt="Good Shrub" /></a>
    <nav className="header-actions" aria-label="Main navigation">
      <ProductMenu items={teaMenuItems} />
      <a className="nav-link" href="/our-story/">Our story</a>
      <a className="nav-link" href="/#where-to-buy">Where to buy</a>
      <span className="nav-divider" aria-hidden="true" />
      <CartIconLink />
      <a className="icon-link" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src="/assets/brand/whatsapp.png" alt="" /></a>
      <a className="icon-link" href="https://www.instagram.com/goodshrub/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="/assets/brand/instagram.png" alt="" /></a>
    </nav>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand-links">
        <a className="footer-brand" href="/" aria-label="Good Shrub home">
          <img src="/assets/brand/goodshrub-logo.png" width="403" height="48" alt="Good Shrub" />
        </a>
        <nav className="footer-links" aria-label="Policies and terms">
          <a href="/return-policy/">Return &amp; Refund Policy</a>
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/terms-and-conditions/">Business Terms &amp; Conditions</a>
        </nav>
      </div>
      <nav className="footer-social-links" aria-label="Social media">
        <a href="https://www.instagram.com/goodshrub/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <img src="/assets/brand/instagram.png" alt="" />
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <img src="/assets/brand/whatsapp.png" alt="" />
        </a>
      </nav>
    </div>
    <div className="footer-bottom">
      <div className="footer-copy">
        <div className="footer-copy-text">
          <p>A Product of Akbar Brothers (Pvt) Ltd</p>
          <p>No. 334, T.B Jayah Mawatha, <br />Colombo 10, Sri Lanka</p>
          <p>This product is sustainably grown <br />and responsibly made</p>
        </div>
        <span className="certification-badge"><img src="/assets/brand/footer-artwork.png" width="1861" height="74" alt="Rainforest Alliance Certified" /></span>
      </div>
    </div>
  </footer>;
}
