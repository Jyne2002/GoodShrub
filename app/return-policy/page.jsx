import PolicyPage from '../components/PolicyPage';

export const metadata = {
  title: 'Return & Refund Policy | Good Shrub',
  description:
    'Return, replacement, and refund policy for Good Shrub sparkling cold brew tea orders from Akbar Brothers (Pvt) Ltd.',
};

const sections = [
  {
    id: 'scope',
    title: 'Overview & Scope',
    paragraphs: [
      <>
        This Return &amp; Refund Policy applies to orders for Good Shrub sparkling cold brew tea
        products—including individual 355 mL cans and 6-can Assortment Packs—placed with{' '}
        <strong>Akbar Brothers (Pvt) Ltd</strong> via{' '}
        <a href="https://www.goodshrub.com/">goodshrub.com</a>, WhatsApp, email, or direct
        invoice.
      </>,
      'We take care to brew, seal, and pack every batch responsibly. If something is not right with your delivery, we will work with you promptly to put it right.',
    ],
  },
  {
    id: 'perishable-beverages',
    title: 'Food & Beverage Safety',
    paragraphs: [
      'Because Good Shrub sparkling cold brew teas are sealed food and beverage products, we cannot accept returns of opened, unsealed, or partially consumed cans or boxes.',
      'For quality and safety reasons, any returned unopened product must remain in its original, factory-sealed, undamaged packaging and must have been stored in a clean, cool, dry environment.',
    ],
  },
  {
    id: 'damaged-or-incorrect',
    title: 'Damaged, Defective, or Incorrect Orders',
    paragraphs: [
      'Please inspect your order as soon as it arrives. You are eligible for a replacement or refund if your order arrives:',
    ],
    items: [
      'With leaking, ruptured, heavily dented, or unsealed cans caused during transit.',
      'With incorrect tea varieties or missing items compared to your confirmed order.',
      'With a quality defect or past its best-before date upon delivery.',
    ],
  },
  {
    id: 'claim-window',
    title: 'Reporting an Issue & Unopened Returns',
    paragraphs: [
      <>
        To report a damaged, defective, or incorrect delivery, please contact us within{' '}
        <strong>7 days of delivery</strong> at{' '}
        <a href="mailto:hello@goodshrub.com">hello@goodshrub.com</a> or{' '}
        <a href="tel:+13648886830">+1 (364) 888-6830</a> with your order reference, a brief
        description of the issue, and clear photos of the outer carton and affected cans.
      </>,
      'Orders may be cancelled prior to dispatch by contacting our team immediately. For unopened, sealed cases or Assortment Packs where you wish to request a discretionary return, please contact us within 14 days of delivery for written authorization. Return shipping costs are the responsibility of the customer unless the return results from our error or a confirmed product defect.',
    ],
  },
  {
    id: 'refund-processing',
    title: 'Replacements & Refund Processing',
    paragraphs: [
      'Once we review your claim (and receive any authorized return, where applicable), we will notify you of approval and offer either a replacement shipment at no extra charge or a refund.',
      'Approved refunds are issued to your original payment method. Please allow 5 to 10 business days after approval for the credit to appear, depending on your bank or payment provider.',
    ],
  },
  {
    id: 'wholesale-returns',
    title: 'Wholesale & Retail Partner Orders',
    paragraphs: [
      <>
        Commercial, distributor, and retail stockist orders shipped under agreed Incoterms (such as
        FOB) are governed by the inspection period, claim documentation, and credit or replacement
        terms stated in the relevant commercial invoice or supply agreement, together with our{' '}
        <a href="/terms-and-conditions/">Business Terms &amp; Conditions</a>.
      </>,
    ],
  },
  {
    id: 'how-to-contact',
    title: 'How to Request a Return or Refund',
    paragraphs: [
      <>
        Reach out to our customer care team via email at{' '}
        <a href="mailto:hello@goodshrub.com">hello@goodshrub.com</a>, by phone or WhatsApp at{' '}
        <a href="tel:+13648886830">+1 (364) 888-6830</a>, or through our{' '}
        <a href="/contact/">Contact page</a>. Please include your full name, delivery address,
        order summary, and supporting photographs so we can assist you quickly.
      </>,
    ],
  },
];

export default function ReturnPolicyPage() {
  return (
    <PolicyPage
      title="Return & Refund Policy"
      lead="Clear guidelines on damaged deliveries, cancellations, replacements, and refunds for Good Shrub sparkling cold brew tea orders."
      lastUpdated="December 16, 2026"
      currentHref="/return-policy/"
      sections={sections}
    />
  );
}
