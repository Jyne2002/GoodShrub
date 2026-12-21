import PolicyPage from '../components/PolicyPage';

export const metadata = {
  title: 'Business Terms & Conditions | Good Shrub',
  description:
    'Business terms and conditions governing the use of goodshrub.com and consumer or commercial orders with Good Shrub and Akbar Brothers (Pvt) Ltd.',
};

const sections = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    paragraphs: [
      <>
        These Business Terms &amp; Conditions govern your use of{' '}
        <a href="https://www.goodshrub.com/">goodshrub.com</a> and all consumer, retail, and
        wholesale orders placed with <strong>Good Shrub</strong>, a product of{' '}
        <strong>Akbar Brothers (Pvt) Ltd</strong> (No. 334, T.B Jayah Mawatha, Colombo 10, Sri
        Lanka).
      </>,
      'By accessing this website, submitting an order inquiry, or purchasing Good Shrub products, you agree to be bound by these terms.',
    ],
  },
  {
    id: 'products-availability',
    title: 'Products, Craft & Availability',
    paragraphs: [
      'Good Shrub produces single-origin sparkling cold brew teas in 355 mL cans (including Green Tea, Ceylon Black, and Da Hong Pao) as well as our 6-can Assortment Pack. All products are offered subject to stock availability, seasonal tea leaf supply, and batch production schedules.',
      'Our teas contain naturally occurring caffeine. Product descriptions, ingredients, origin details, and nutritional facts are presented accurately in good faith and should be reviewed carefully before ordering if you have dietary sensitivities.',
    ],
  },
  {
    id: 'pricing-currency',
    title: 'Pricing, Quotations & Currency',
    paragraphs: [
      'Listed retail prices (such as US$2.49 per individual 355 mL can, sold in a minimum quantity of 6 cans, and US$14.94 per 6-can Assortment Pack) and indicative wholesale/FOB prices (such as FOB US$2.00 for Green Tea and Ceylon Black, and US$2.30 for Da Hong Pao) are quoted in U.S. Dollars (US$) unless otherwise specified in writing.',
      'Prices are subject to change without prior notice. Applicable taxes, import duties, freight, insurance, and local delivery charges are confirmed separately prior to final order acceptance.',
    ],
  },
  {
    id: 'orders-acceptance',
    title: 'Orders & Contract Formation',
    paragraphs: [
      'Submitting a cart list or inquiry via WhatsApp, email, telephone, or our Contact page constitutes a request to order and does not create a binding contract on its own.',
      'An order is accepted and binding only when Akbar Brothers (Pvt) Ltd confirms availability, final pricing, delivery terms, and payment instructions in writing (including via proforma or commercial invoice). We reserve the right to decline or limit quantities on any order.',
    ],
  },
  {
    id: 'wholesale-export',
    title: 'Wholesale, Trade & Export Terms',
    paragraphs: [
      'For retail stockists, distributors, and commercial buyers requesting Good Shrub for their stores or markets:',
    ],
    items: [
      'Minimum order quantities, payment schedules, and lead times are governed by the confirmed commercial quotation or supply agreement.',
      'Export and trade shipments follow the agreed Incoterms (such as FOB) stated on the commercial invoice; risk of loss passes in accordance with those agreed shipping terms.',
      'Commercial buyers are responsible for verifying local import permits, customs clearance, and food/beverage labeling compliance in their destination territory unless otherwise agreed in writing.',
    ],
  },
  {
    id: 'returns-claims',
    title: 'Returns, Refunds & Claims',
    paragraphs: [
      <>
        All cancellations, damaged goods reports, replacements, and refunds are handled in
        accordance with our <a href="/return-policy/">Return &amp; Refund Policy</a>, which is
        incorporated into these Business Terms &amp; Conditions by reference.
      </>,
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    paragraphs: [
      'All brand names, trademarks ("Good Shrub" and "GoodShrub"), logos, packaging designs, photography, graphics, and written copy on goodshrub.com are owned by or licensed to Akbar Brothers (Pvt) Ltd.',
      'You may view and share links to our website for personal or legitimate trade evaluation purposes, but you may not copy, modify, redistribute, or use our brand assets commercially without prior written permission.',
    ],
  },
  {
    id: 'liability-force-majeure',
    title: 'Limitation of Liability & Force Majeure',
    paragraphs: [
      'To the maximum extent permitted by applicable law, Akbar Brothers (Pvt) Ltd is not liable for any indirect, incidental, special, or consequential damages arising out of your use of goodshrub.com or delays in product delivery.',
      'We are not responsible for delays or non-performance caused by events beyond our reasonable control, including agricultural or harvest disruptions, carrier delays, port congestion, customs holds, natural disasters, or governmental actions.',
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing Law & Contact',
    paragraphs: [
      'These Business Terms & Conditions are governed by and construed in accordance with the laws of Sri Lanka, without prejudice to any mandatory consumer protection rights applicable in your jurisdiction.',
      <>
        For commercial inquiries or questions regarding these terms, please contact{' '}
        <strong>Akbar Brothers (Pvt) Ltd</strong> at{' '}
        <a href="mailto:hello@goodshrub.com">hello@goodshrub.com</a>, call{' '}
        <a href="tel:+13648886830">+1 (364) 888-6830</a>, or write to No. 334, T.B Jayah Mawatha,
        Colombo 10, Sri Lanka.
      </>,
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <PolicyPage
      title="Business Terms & Conditions"
      lead="Terms governing website use, consumer orders, and commercial trade with Good Shrub and Akbar Brothers (Pvt) Ltd."
      lastUpdated="December 16, 2026"
      currentHref="/terms-and-conditions/"
      sections={sections}
    />
  );
}
