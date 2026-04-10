import React from 'react';
import { FileText, CheckCircle, Briefcase, UserX, Copyright, CreditCard, AlertTriangle, XCircle, Scale, PenTool, Mail } from 'lucide-react';

const TermsOfService = () => {
  const sections = [
    {
      icon: CheckCircle, title: '1. Acceptance of Terms',
      content: 'By accessing or using our website/services, you agree to comply with these Terms.'
    },
    {
      icon: Briefcase, title: '2. Services',
      content: 'We provide services including (but not limited to):',
      items: ['Infrastructure development', 'Engineering & construction (EPC, turnkey, etc.)', 'Architecture & urban planning', 'Consultancy & project management', 'IT and smart infrastructure solutions']
    },
    {
      icon: UserX, title: '3. User Responsibilities',
      content: 'You agree NOT to:',
      items: ['Use the website for illegal purposes', 'Provide false or misleading information', 'Attempt to hack, disrupt, or misuse systems']
    },
    {
      icon: Copyright, title: '4. Intellectual Property',
      content: 'All content on this website (designs, text, graphics, etc.) belongs to ALTIORA PROJECTS LLP unless stated otherwise. You cannot copy, reproduce, or distribute without permission.'
    },
    {
      icon: CreditCard, title: '5. Payments & Contracts',
      items: ['Any service engagement may require separate contracts', 'Pricing, timelines, and deliverables will be defined in agreements', 'Payments must be made as per agreed terms']
    },
    {
      icon: AlertTriangle, title: '6. Limitation of Liability',
      content: 'We are not liable for:',
      items: ['Indirect or consequential damages', 'Loss due to third-party actions', 'Delays caused by external factors']
    },
    {
      icon: XCircle, title: '7. Termination',
      content: 'We reserve the right to suspend or terminate access if:',
      items: ['Terms are violated', 'Misuse or fraudulent activity is detected']
    },
    {
      icon: Scale, title: '8. Governing Law',
      content: 'These Terms are governed by the laws of India.\nJurisdiction: Jammu & Kashmir courts.'
    },
    {
      icon: PenTool, title: '9. Amendments',
      content: 'We may update these Terms anytime. Continued usage constitutes acceptance of the updated terms.'
    },
    {
      icon: Mail, title: '10. Contact',
      content: 'For any queries:\nALTIORA PROJECTS LLP\nBudgam, Jammu & Kashmir, India'
    }
  ];

  const disclaimerSections = [
    { title: '1. General Information', content: 'The information provided by ALTIORA PROJECTS LLP on this website is for general informational purposes only. While we strive to keep information accurate and up to date, we make no warranties of any kind regarding completeness, reliability, or accuracy.' },
    { title: '2. No Professional Liability', content: 'All consultancy, engineering, architectural, and technical content is provided for general understanding and does not constitute legally binding professional advice unless formal agreements are executed.' },
    { title: '3. External Links Disclaimer', content: 'Our website may contain links to third-party websites. We do not control or guarantee their content, accuracy, or policies.' },
    { title: '4. Limitation of Liability', content: 'Under no circumstances shall ALTIORA PROJECTS LLP be held liable for any loss or damage arising from the use of this website.' },
    { title: '5. Consent', content: 'By using our website, you agree to this Disclaimer.' }
  ];

  const refundSections = [
    { title: '1. General Policy', content: 'Due to the nature of services (consultancy, engineering, project execution), payments once made are generally non-refundable.' },
    { title: '2. Exceptions', content: 'Refunds may be considered only if:', items: ['Work has not been initiated', 'Cancellation is mutually agreed upon', 'Overpayment or duplicate payment occurs'] },
    { title: '3. Project-Based Refunds', content: 'For ongoing projects:', items: ['Refunds (if any) will be pro-rata based on work completed', 'Costs already incurred will be deducted'] },
    { title: '4. Cancellation', content: 'Either party may cancel a project as per terms defined in the specific contract agreement.' }
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-br from-altiora-navy to-altiora-dark py-20 text-center text-white">
        <div className="container-custom">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6 border border-white/20">
            <FileText className="w-5 h-5 text-altiora-gold" />
            <span className="text-sm font-semibold tracking-wide text-altiora-gold uppercase">Legal</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Rules and guidelines governing your use of our services.
          </p>
          <p className="text-sm text-blue-100/60 mt-4">Effective Date: 05 March 2026</p>
        </div>
      </section>

      {/* Terms of Service */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold text-altiora-navy mb-8 flex items-center gap-3">
            <FileText className="w-8 h-8 text-altiora-cobalt" />
            Terms of Service
          </h2>
          <div className="space-y-8">
            {sections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-xl border-2 border-gray-200 border-l-4 border-l-altiora-cobalt p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-altiora-cobalt/10 rounded-lg">
                    <section.icon className="w-5 h-5 text-altiora-cobalt" />
                  </div>
                  <h3 className="text-xl font-bold text-altiora-navy">{section.title}</h3>
                </div>
                {section.content && <p className="text-gray-700 leading-relaxed whitespace-pre-line">{section.content}</p>}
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold text-altiora-navy mb-8 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-altiora-gold" />
            Disclaimer
          </h2>
          <div className="space-y-6">
            {disclaimerSections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-xl border-2 border-gray-200 border-l-4 border-l-altiora-gold p-6 shadow-sm">
                <h3 className="text-lg font-bold text-altiora-navy mb-2">{section.title}</h3>
                <p className="text-gray-700 leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refund & Cancellation */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold text-altiora-navy mb-8 flex items-center gap-3">
            <CreditCard className="w-8 h-8 text-altiora-cobalt" />
            Refund & Cancellation Policy
          </h2>
          <div className="space-y-6">
            {refundSections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-xl border-2 border-gray-200 border-l-4 border-l-altiora-cobalt p-6 shadow-sm">
                <h3 className="text-lg font-bold text-altiora-navy mb-2">{section.title}</h3>
                <p className="text-gray-700 leading-relaxed">{section.content}</p>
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
