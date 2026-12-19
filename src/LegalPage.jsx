import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

const CONTACT = {
  heading: 'PLAN A AUTO SPA',
  lines: [
    { label: 'Website', value: 'https://planaautospa.net', href: 'https://planaautospa.net' },
    { label: 'Email', value: 'Planaautospa@gmail.com', href: 'mailto:Planaautospa@gmail.com' },
    { label: 'Phone', value: '626-224-6127', href: 'tel:6262246127' },
  ],
};

export const LEGAL_PAGES = {
  '/terms-of-service': {
    title: 'Terms of Service',
    effectiveDate: 'December 17, 2026',
    intro: ['Welcome to PLAN A AUTO SPA. By booking or receiving our services, you agree to the following terms.'],
    sections: [
      {
        heading: 'Services',
        paragraphs: ['PLAN A AUTO SPA provides mobile automotive detailing services, including:'],
        list: [
          'Full Detail',
          'Interior Deep Cleaning',
          'Exterior Hand Washing',
          'Monthly Maintenance',
          'Paint Correction',
          'Headlight Restoration',
          'Other detailing services as offered.',
        ],
      },
      {
        heading: 'Appointments and Scheduling',
        list: [
          'Services are provided by appointment.',
          'Customers must provide accurate contact information and service locations.',
          'Appointment availability may vary.',
          'Any changes to appointments should be communicated as early as possible.',
        ],
      },
      {
        heading: 'Pricing and Payment',
        list: [
          'Prices depend on vehicle size, condition, and requested services.',
          'Additional charges may apply for excessive dirt, pet hair, stains, or other conditions requiring additional labor.',
          'Any additional charges will be communicated before proceeding.',
          'Payment terms will be confirmed when booking.',
        ],
      },
      {
        heading: 'Cancellations and Rescheduling',
        paragraphs: [
          'Customers should provide advance notice when canceling or rescheduling appointments. Any cancellation or deposit policies will be communicated at the time of booking.',
        ],
      },
      {
        heading: 'Vehicle Condition',
        paragraphs: ['Customers are responsible for informing PLAN A AUTO SPA of:'],
        list: [
          'Existing scratches, dents, or damaged surfaces.',
          'Loose or damaged interior components.',
          'Special materials or surfaces requiring specific care.',
          'Personal belongings left inside the vehicle.',
        ],
        after: ['PLAN A AUTO SPA is not responsible for pre-existing damage or normal wear and tear.'],
      },
      {
        heading: 'Cleaning Results',
        paragraphs: [
          'While we strive to provide excellent results, complete removal of certain stains, odors, scratches, or other imperfections cannot be guaranteed. Results depend on the vehicle’s condition and materials.',
        ],
      },
      {
        heading: 'Customer Responsibilities',
        paragraphs: [
          'Customers must provide safe and reasonable access to the vehicle at the scheduled appointment location. Vehicles should be accessible and personal belongings should be removed when possible.',
        ],
      },
      {
        heading: 'Weather and Safety',
        paragraphs: [
          'Appointments may be rescheduled due to weather, unsafe working conditions, or circumstances outside our control.',
        ],
      },
      {
        heading: 'Limitation of Liability',
        paragraphs: [
          'PLAN A AUTO SPA will exercise reasonable care while performing services. Nothing in these terms excludes liability that cannot legally be excluded under applicable law.',
        ],
      },
      {
        heading: 'Changes to These Terms',
        paragraphs: [
          'PLAN A AUTO SPA reserves the right to update these terms when necessary. Updated terms will be published on our website.',
        ],
      },
      { heading: 'Contact Information', contact: true },
    ],
    closing: 'By booking a service, you acknowledge that you have read and agreed to these Terms of Service.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    effectiveDate: 'December 17, 2026',
    intro: [
      'PLAN A AUTO SPA respects your privacy and is committed to protecting the personal information you provide when using our website or booking our mobile detailing services.',
    ],
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: ['We may collect the following information:'],
        list: [
          'Name',
          'Phone number',
          'Email address',
          'Service address or location',
          'Vehicle information',
          'Appointment and booking details',
          'Payment-related information processed through payment providers.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        paragraphs: ['We use customer information to:'],
        list: [
          'Schedule and confirm appointments.',
          'Communicate about services and bookings.',
          'Provide estimates and process payments.',
          'Send appointment updates.',
          'Respond to questions and customer requests.',
          'Improve our services and customer experience.',
        ],
      },
      {
        heading: 'Sharing of Information',
        paragraphs: [
          'We may share necessary information with service providers that help us operate our business, such as website hosting, booking, and payment processing providers.',
          'We do not sell customer personal information for money.',
        ],
      },
      {
        heading: 'Payment Information',
        paragraphs: [
          'Payments may be processed through third-party payment providers. PLAN A AUTO SPA does not intend to store customers’ complete payment card information.',
          'Payment providers maintain their own privacy and security policies.',
        ],
      },
      {
        heading: 'Website and Cookies',
        paragraphs: [
          'Our website or third-party services may use cookies and similar technologies to improve website functionality, understand website traffic, and improve customer experience.',
        ],
      },
      {
        heading: 'Data Protection',
        paragraphs: [
          'We take reasonable steps to protect customer information against unauthorized access, disclosure, or misuse. However, no electronic storage or transmission method can be guaranteed to be completely secure.',
        ],
      },
      {
        heading: 'Your Privacy Rights',
        paragraphs: ['Depending on applicable privacy laws, you may have the right to:'],
        list: [
          'Request access to personal information we hold.',
          'Request correction of inaccurate information.',
          'Request deletion of personal information.',
          'Opt out of certain marketing communications.',
          'Exercise other privacy rights available under applicable law.',
        ],
      },
      {
        heading: 'Third-Party Websites',
        paragraphs: [
          'Our website may contain links to third-party websites or booking platforms. PLAN A AUTO SPA is not responsible for the privacy practices of external websites.',
        ],
      },
      {
        heading: 'Children’s Privacy',
        paragraphs: [
          'Our services and website are not directed toward children under 13. We do not knowingly collect personal information directly from children under 13.',
        ],
      },
      {
        heading: 'Updates to This Policy',
        paragraphs: [
          'We may update this Privacy Policy periodically. Changes will be posted on our website with an updated effective date.',
        ],
      },
      {
        heading: 'Contact Us',
        paragraphs: ['For privacy questions or requests regarding your personal information, contact:'],
        contact: true,
      },
    ],
  },
};

export function getLegalPage(pathname) {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return LEGAL_PAGES[normalized] || null;
}

function LegalPage({ page }) {
  useEffect(() => {
    document.title = `${page.title} | Plan A Auto Spa`;
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <header className="bg-gradient-to-b from-black to-primary border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img src="/image.png" alt="Plan A Auto Spa Logo" className="h-12 mr-3" />
            <div className="text-white">
              <p className="text-xl font-bold">PLAN A AUTO SPA</p>
              <p className="text-sm text-blue-200">MOBILE DETAILING</p>
            </div>
          </a>
          <a href="/" className="hidden sm:flex items-center text-sm text-blue-200 hover:text-yellow-400 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to home
          </a>
        </div>
        <div className="container mx-auto px-4 pt-8 pb-12">
          <p className="text-yellow-400 uppercase tracking-[0.2em] text-xs font-semibold mb-3">Plan A Auto Spa</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">{page.title}</h1>
          <p className="mt-3 text-blue-200">Effective Date: {page.effectiveDate}</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <article className="max-w-3xl mx-auto bg-slate-900/70 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl">
          {page.intro.map((text) => (
            <p key={text} className="text-lg leading-relaxed text-slate-300 mb-6">{text}</p>
          ))}

          <ol className="space-y-8">
            {page.sections.map((section, index) => (
              <li key={section.heading}>
                <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
                  <span className="text-yellow-400 mr-2">{index + 1}.</span>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p key={text} className="leading-relaxed text-slate-300 mb-3">{text}</p>
                ))}
                {section.list && (
                  <ul className="list-disc pl-6 space-y-1.5 text-slate-300 marker:text-yellow-400 mb-3">
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {section.after?.map((text) => (
                  <p key={text} className="leading-relaxed text-slate-300 mb-3">{text}</p>
                ))}
                {section.contact && (
                  <div className="mt-2 rounded-xl border border-white/10 bg-black/40 p-5">
                    <p className="font-bold text-white mb-2">{CONTACT.heading}</p>
                    {CONTACT.lines.map((line) => (
                      <p key={line.label} className="text-slate-300">
                        {line.label}:{' '}
                        <a href={line.href} className="text-blue-300 hover:text-yellow-400 transition-colors">{line.value}</a>
                      </p>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>

          {page.closing && (
            <p className="mt-10 pt-6 border-t border-white/10 font-medium text-white">{page.closing}</p>
          )}
        </article>
      </main>

      <footer className="bg-black border-t border-white/10 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Plan A Auto Spa. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="/" className="hover:text-yellow-400 transition-colors">Home</a>
            <a href="/privacy-policy" className="hover:text-yellow-400 transition-colors">Privacy Policy</a>
            <a href="/terms-of-service" className="hover:text-yellow-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LegalPage;
