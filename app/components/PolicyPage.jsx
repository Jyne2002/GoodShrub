import { whatsappLink } from '../products';

const policyLinks = [
  { href: '/return-policy/', label: 'Return & Refund Policy' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/terms-and-conditions/', label: 'Business Terms & Conditions' },
];

export default function PolicyPage({
  title,
  lead,
  lastUpdated,
  currentHref,
  sections,
}) {
  const relatedPolicies = policyLinks.filter((link) => link.href !== currentHref);

  return (
    <main id="main" className="inner-page policy-page">
      <header className="policy-header">
        <p className="eyebrow">Good Shrub Policies</p>
        <h1>
          {title}
          <span className="accent-dot">.</span>
        </h1>
        <p className="policy-lead">{lead}</p>
        <p className="policy-meta">
          Last updated: {lastUpdated} &middot; Operated by Akbar Brothers (Pvt) Ltd
        </p>
      </header>

      <div className="policy-layout">
        <div className="policy-content">
          {sections.map((section, index) => (
            <section
              className="policy-section"
              id={section.id}
              key={section.id}
              aria-labelledby={`${section.id}-title`}
            >
              <span className="policy-section-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.paragraphs?.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
              {section.items && (
                <ul className="policy-list">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="policy-aside" aria-label="Policy navigation and contact">
          <div className="policy-card">
            <p className="eyebrow">On this page</p>
            <h2>Quick navigation</h2>
            <nav aria-label={`${title} sections`}>
              <ul className="policy-toc">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="policy-card">
            <p className="eyebrow">Other policies</p>
            <h2>More from Good Shrub</h2>
            <div className="policy-related-links">
              {relatedPolicies.map((policy) => (
                <a className="button button-dark" href={policy.href} key={policy.href}>
                  {policy.label}
                </a>
              ))}
            </div>
          </div>

          <div className="policy-card policy-contact-card">
            <p className="eyebrow">Need assistance?</p>
            <h2>Talk to our team.</h2>
            <p>
              Akbar Brothers (Pvt) Ltd
              <br />
              No. 334, T.B Jayah Mawatha,
              <br />
              Colombo 10, Sri Lanka
            </p>
            <dl className="policy-contact-details">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:hello@goodshrub.com">hello@goodshrub.com</a>
                </dd>
              </div>
              <div>
                <dt>Phone / WhatsApp</dt>
                <dd>
                  <a href="tel:+13648886830">+1 (364) 888-6830</a>
                </dd>
              </div>
            </dl>
            <div className="policy-contact-actions">
              <a className="button button-dark" href="/contact/">
                Contact page
              </a>
              <a
                className="button button-light policy-whatsapp-button"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
