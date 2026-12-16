import PolicyPage from '../components/PolicyPage';

export const metadata = {
  title: 'Privacy Policy | Good Shrub',
  description:
    'How Good Shrub and Akbar Brothers (Pvt) Ltd collect, use, store, and protect your personal information.',
};

const sections = [
  {
    id: 'who-we-are',
    title: 'Who We Are',
    paragraphs: [
      <>
        The website <a href="https://www.goodshrub.com/">goodshrub.com</a> is operated by{' '}
        <strong>Akbar Brothers (Pvt) Ltd</strong>, located at No. 334, T.B Jayah Mawatha, Colombo
        10, Sri Lanka.
      </>,
      'This Privacy Policy explains what information is collected when you browse our website or contact us about Good Shrub products, and how we handle and protect that information.',
    ],
  },
  {
    id: 'information-collected',
    title: 'Information We Collect',
    paragraphs: [
      'We keep data collection minimal and only collect information needed to operate our website and respond to your requests:',
    ],
    items: [
      'Contact & order details you share: When you reach out via our Contact page, WhatsApp, email, or telephone, you may provide your name, email address, phone number, business or store name, delivery address, and the products you wish to order or inquire about.',
      'Local browser storage (Cart): When you add teas to your cart on goodshrub.com, your selection is stored locally in your browser via localStorage so your cart persists while you browse. This cart data stays on your device until you clear it or choose to send an order message.',
      'Technical & server logs: Our hosting infrastructure may automatically log standard request metadata (such as IP address, browser user-agent, requested URL, and timestamp) to maintain website availability and security.',
    ],
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    paragraphs: ['We use the information you provide solely for legitimate business purposes:'],
    items: [
      'To respond to product questions, customer support inquiries, and retail stockist requests.',
      'To confirm product availability, prepare quotations, and fulfill consumer or wholesale orders.',
      'To process returns, replacements, refunds, and accounting or regulatory records.',
      'To safeguard goodshrub.com against abuse, fraud, or technical disruption.',
    ],
  },
  {
    id: 'third-parties',
    title: 'Third-Party Platforms & Sharing',
    paragraphs: [
      'We do not sell, rent, or trade your personal information to third parties for advertising or marketing.',
      'When you choose to message or submit an order inquiry through WhatsApp or visit our Instagram page (@goodshrub), your interaction on those external platforms is governed by the privacy policies and terms of those third-party providers. We may share necessary delivery or invoicing details with logistics carriers, payment processors, or professional advisors strictly as required to fulfill your order or comply with law.',
    ],
  },
  {
    id: 'retention-security',
    title: 'Data Retention & Security',
    paragraphs: [
      'We retain messages, invoices, and order correspondence only for as long as reasonably needed to complete your transaction, provide support, and meet applicable legal, tax, and accounting obligations.',
      'We implement reasonable administrative and technical safeguards to protect personal information under our control against unauthorized access, loss, or misuse.',
    ],
  },
  {
    id: 'your-choices',
    title: 'Your Rights & Choices',
    paragraphs: [
      'You can remove items from your cart or clear site storage in your browser settings at any time.',
      <>
        Depending on applicable data protection laws in your jurisdiction, you may request access
        to, correction of, or deletion of personal information you have provided to us by emailing{' '}
        <a href="mailto:hello@goodshrub.com">hello@goodshrub.com</a>.
      </>,
    ],
  },
  {
    id: 'policy-updates',
    title: 'Updates & Contact',
    paragraphs: [
      'We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. The revised date will always appear at the top of this page.',
      <>
        If you have any questions about this Privacy Policy, please contact{' '}
        <strong>Akbar Brothers (Pvt) Ltd</strong> at{' '}
        <a href="mailto:hello@goodshrub.com">hello@goodshrub.com</a> or{' '}
        <a href="tel:+13648886830">+1 (364) 888-6830</a>.
      </>,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      lead="How Good Shrub and Akbar Brothers (Pvt) Ltd handle your inquiries, browser cart storage, and personal information."
      lastUpdated="December 16, 2026"
      currentHref="/privacy-policy/"
      sections={sections}
    />
  );
}
