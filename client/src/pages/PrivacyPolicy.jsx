import React from 'react';
import { Shield, Eye, Database, Share2, Lock, Cookie, UserCheck, ExternalLink, RefreshCw, Mail } from 'lucide-react';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: Eye, title: '1. Introduction',
      content: 'ALTIORA PROJECTS LLP ("LLP", "we", "our", or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or engage with our services.'
    },
    {
      icon: Database, title: '2. Information We Collect',
      content: null,
      subsections: [
        { subtitle: 'a) Personal Information', items: ['Name', 'Email address', 'Phone number', 'Address', 'Any details submitted through forms or communication'] },
        { subtitle: 'b) Technical Information', items: ['IP address', 'Browser type', 'Device information', 'Pages visited and usage behavior'] },
        { subtitle: 'c) Business Information', items: ['Project details', 'Company/organization data shared for consultancy or services'] }
      ]
    },
    {
      icon: Shield, title: '3. How We Use Your Information',
      items: ['Provide and manage our services', 'Respond to inquiries and proposals', 'Improve website performance and user experience', 'Comply with legal obligations', 'Communicate updates, offers, or service-related information']
    },
    {
      icon: Share2, title: '4. Data Sharing',
      content: 'We do NOT sell your data. We may share information only:',
      items: ['With trusted partners/vendors for service delivery', 'When required by law or government authorities', 'To protect legal rights of the LLP']
    },
    {
      icon: Lock, title: '5. Data Security',
      content: 'We implement appropriate technical and organizational measures to protect your data against unauthorized access, misuse, or disclosure.'
    },
    {
      icon: Cookie, title: '6. Cookies Policy',
      content: 'Our website may use cookies to:',
      items: ['Enhance user experience', 'Analyze traffic', 'Store preferences'],
      footer: 'You can disable cookies in your browser settings.'
    },
    {
      icon: UserCheck, title: '7. Your Rights',
      content: 'You have the right to:',
      items: ['Access your data', 'Request correction or deletion', 'Withdraw consent']
    },
    {
      icon: ExternalLink, title: '8. Third-Party Links',
      content: 'Our website may contain links to third-party platforms. We are not responsible for their privacy practices.'
    },
    {
      icon: RefreshCw, title: '9. Changes to This Policy',
      content: 'We may update this policy from time to time. Continued use of the website means you accept those changes.'
    },
    {
      icon: Mail, title: '10. Contact Us',
      content: 'ALTIORA PROJECTS LLP\nRegistered Office: 250 KVA Bus Stand, Nagam, Chadoora, Budgam, Jammu & Kashmir – 191113, India'
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-altiora-navy to-altiora-dark py-20 text-center text-white">
        <div className="container-custom">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6 border border-white/20">
            <Shield className="w-5 h-5 text-altiora-gold" />
            <span className="text-sm font-semibold tracking-wide text-altiora-gold uppercase">Legal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            How we collect, use, and protect your personal data.
          </p>
          <p className="text-sm text-blue-100/60 mt-4">Effective Date: 05 March 2026</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="space-y-10">
            {sections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-xl border-2 border-gray-200 border-l-4 border-l-altiora-cobalt p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-altiora-cobalt/10 rounded-lg">
                    <section.icon className="w-5 h-5 text-altiora-cobalt" />
                  </div>
                  <h2 className="text-xl font-bold text-altiora-navy">{section.title}</h2>
                </div>
                
                {section.content && (
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{section.content}</p>
                )}
                
                {section.subsections && section.subsections.map((sub, sIdx) => (
                  <div key={sIdx} className="mt-4">
                    <h3 className="font-semibold text-altiora-dark mb-2">{sub.subtitle}</h3>
                    <ul className="space-y-1 ml-4">
                      {sub.items.map((item, iIdx) => (
                        <li key={iIdx} className="text-gray-600 text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-altiora-gold rounded-full mt-2 shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {section.items && (
                  <ul className="mt-3 space-y-2 ml-4">
                    {section.items.map((item, iIdx) => (
                      <li key={iIdx} className="text-gray-600 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-altiora-gold rounded-full mt-2 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.footer && (
                  <p className="text-gray-500 text-sm mt-3 italic">{section.footer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
