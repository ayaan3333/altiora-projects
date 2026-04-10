import React, { useState } from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import Button from '../components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { contactService } from '../api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await contactService.submit(formData);
      setStatus({ 
        type: 'success', 
        message: 'Your message has been received. Our team will contact you shortly.' 
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: error.response?.data?.errors?.[0]?.msg || 'Failed to send message. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Office',
      details: ['Registered Office: 250 KVA Bus Stand,', 'Nagam, Chadoora, Budgam, J&K - 191113']
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 XXXXX XXXXX', '+91 XXXXX XXXXX']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@altioraprojects.com', 'careers@altioraprojects.com']
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Saturday', '9:00 AM - 6:00 PM (IST)']
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-altiora-dark py-20 text-center text-white border-b-4 border-altiora-gold">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Get in touch to discuss your infrastructure, engineering, and construction requirements.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            
            {/* Contact Information & Map */}
            <div className="bg-gradient-to-br from-altiora-navy to-altiora-dark text-white p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 rounded-full bg-white opacity-5"></div>
              <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-48 h-48 rounded-full bg-altiora-gold opacity-20"></div>
              
              <div className="relative z-10">
                 <h2 className="text-3xl font-bold mb-8">Let's Build Together</h2>
                 <div className="space-y-8">
                   {contactInfo.map((info, idx) => (
                     <div key={idx} className="flex items-start gap-4">
                       <div className="p-3 bg-white/10 rounded-lg shrink-0">
                         <info.icon className="w-6 h-6 text-altiora-light" />
                       </div>
                       <div>
                         <h4 className="text-lg font-semibold mb-1">{info.title}</h4>
                         {info.details.map((detail, dIdx) => (
                           <p key={dIdx} className="text-blue-100 text-sm leading-relaxed">{detail}</p>
                         ))}
                       </div>
                     </div>
                   ))}
                 </div>
              </div>

              {/* Google Maps Embed */}
              <div className="mt-12 rounded-xl overflow-hidden h-48 border-2 border-white/20 relative z-10 shadow-inner">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105779.4312818902!2d74.6543884!3d33.9161726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e18fb0658fa231%3A0xe5a2abec5c1a85ed!2sBudgam%2C%20Jammu%20and%20Kashmir!5e0!3m2!1sen!2sin!4v1711717000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-6 sm:p-10 lg:p-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-altiora-dark mb-2">Send us a Message</h2>
              <p className="text-gray-500 mb-8 text-sm sm:text-base">Fill out the form below and we will get back to you shortly.</p>

              {status.message && (
                <div className={`p-4 rounded-xl mb-6 text-sm font-medium ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                    <input
                      type="text" id="name" name="name" required
                      value={formData.name} onChange={handleChange}
                      className="w-full px-4 py-3 text-base rounded-xl border-2 border-gray-200 bg-white text-gray-900
                        focus:border-altiora-cobalt focus:ring-0 outline-none transition-colors
                        placeholder:text-gray-400 appearance-none"
                      placeholder="John Doe"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                    <input
                      type="email" id="email" name="email" required
                      value={formData.email} onChange={handleChange}
                      className="w-full px-4 py-3 text-base rounded-xl border-2 border-gray-200 bg-white text-gray-900
                        focus:border-altiora-cobalt focus:ring-0 outline-none transition-colors
                        placeholder:text-gray-400 appearance-none"
                      placeholder="john@example.com"
                      autoComplete="email"
                      inputMode="email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                    <input
                      type="tel" id="phone" name="phone"
                      value={formData.phone} onChange={handleChange}
                      className="w-full px-4 py-3 text-base rounded-xl border-2 border-gray-200 bg-white text-gray-900
                        focus:border-altiora-cobalt focus:ring-0 outline-none transition-colors
                        placeholder:text-gray-400 appearance-none"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1.5">Subject</label>
                    <input
                      type="text" id="subject" name="subject"
                      value={formData.subject} onChange={handleChange}
                      className="w-full px-4 py-3 text-base rounded-xl border-2 border-gray-200 bg-white text-gray-900
                        focus:border-altiora-cobalt focus:ring-0 outline-none transition-colors
                        placeholder:text-gray-400 appearance-none"
                      placeholder="Tender Inquiry / RFQ"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">Your Message *</label>
                  <textarea
                    id="message" name="message" required rows="5"
                    value={formData.message} onChange={handleChange}
                    className="w-full px-4 py-3 text-base rounded-xl border-2 border-gray-200 bg-white text-gray-900
                      focus:border-altiora-cobalt focus:ring-0 outline-none transition-colors
                      placeholder:text-gray-400 resize-none appearance-none"
                    placeholder="Tell us about your project requirements..."
                  />
                </div>

                <Button
                  type="submit" size="lg"
                  className="w-full rounded-xl shadow-md hover:shadow-lg"
                  isLoading={isSubmitting}
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
