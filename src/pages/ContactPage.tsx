import SEOHead from '../components/SEOHead';
import { useState } from 'react';
import { Send, Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { submitContactInquiry } from '../lib/supabase';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    legalMatter: '',
    urgency: 'normal',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const legalMatters = [
    'Corporate & Commercial Law',
    'Real Estate & Property Law',
    'Immigration Law',
    'Litigation & Dispute Resolution',
    'Family & Matrimonial Law',
    'Employment & Labour Law',
    'Other Legal Matter'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s+()-]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.legalMatter) {
      newErrors.legalMatter = 'Please select a legal matter';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your legal inquiry';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Please provide at least 20 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus('submitting');

    try {
      await submitContactInquiry({
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        legal_matter: formData.legalMatter,
        urgency: formData.urgency,
        message: formData.message
      });

      setStatus('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        legalMatter: '',
        urgency: 'normal',
        message: ''
      });

      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="pt-20">
      <SEOHead
        title="Contact Us - Legal Consultation"
        description="Contact Omire Law Advocates for expert legal services in Kenya. Call +254719208803 or visit our office in Nairobi. Professional consultation for corporate, real estate, immigration, and family law matters."
        keywords="contact lawyer Kenya, legal consultation Nairobi, law firm contact, Kenya attorney contact, legal services Kenya, lawyer Nairobi phone, law office Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/contact"
      />

      <section className="relative py-32 bg-gradient-to-br from-[#003366] via-[#003366] to-[#001a33] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-[#BFA14A] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#BFA14A] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-[#BFA14A]/20 backdrop-blur-sm rounded-full mb-6 border border-[#BFA14A]/30">
                <span className="text-[#BFA14A] font-semibold text-sm">Connect With Us</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Let's Discuss Your Legal Needs
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed mb-8">
                Our experienced legal team is ready to provide expert guidance and tailored solutions for your unique situation
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-white/90">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Direct Line</p>
                    <a href="tel:+254719208803" className="text-lg font-semibold hover:text-[#BFA14A] transition-colors">
                      +254 719 208 803
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-white/90">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Email Address</p>
                    <a href="mailto:info@omirelawadvocates.co.ke" className="text-lg font-semibold hover:text-[#BFA14A] transition-colors">
                      info@omirelawadvocates.co.ke
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent rounded-3xl transform rotate-3"></div>
              <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl overflow-hidden border-2 border-[#BFA14A]/30 shadow-2xl">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(191,161,74,0.1)_25%,rgba(191,161,74,0.1)_50%,transparent_50%,transparent_75%,rgba(191,161,74,0.1)_75%,rgba(191,161,74,0.1))] bg-[length:20px_20px]"></div>
                <img
                  src="/About  us OLA.jpg"
                  alt="Vintage telephone representing classic legal communication"
                  className="w-full h-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-[#003366] mb-6">
                Our Office Information
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Visit us at our conveniently located office in Nairobi, or reach out through any of our contact channels
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-[#BFA14A] transition-colors">
                  <div className="w-12 h-12 bg-[#003366] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#003366] mb-2">Visit Our Office</h3>
                    <p className="text-gray-600">
                      Concert House, Wood Avenue<br />
                      P.O Box 1536-00100<br />
                      Nairobi, Kenya
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-[#BFA14A] transition-colors">
                  <div className="w-12 h-12 bg-[#003366] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#003366] mb-2">Business Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 5:00 PM<br />
                      Saturday: By Appointment Only<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-[#003366] to-[#001a33] rounded-xl text-white">
                  <h3 className="font-semibold text-lg mb-2">24/7 Emergency Legal Support</h3>
                  <p className="text-blue-100 text-sm">
                    For urgent legal matters requiring immediate attention, our emergency hotline is available around the clock
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-10 border border-gray-200">
                {status === 'success' ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#003366] mb-4">Thank You!</h3>
                    <p className="text-gray-600 mb-8">
                      Your inquiry has been received. Our legal team will contact you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-8 py-3 bg-[#003366] text-white rounded-lg hover:bg-[#BFA14A] transition-colors font-semibold"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold text-[#003366] mb-2">Request a Consultation</h2>
                      <p className="text-gray-600">Fill out the form and we'll get back to you within 24 hours</p>
                    </div>

                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-[#003366] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                          errors.fullName
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-200 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-[#003366] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                            errors.email
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                              : 'border-gray-200 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
                          }`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-[#003366] mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                            errors.phone
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                              : 'border-gray-200 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
                          }`}
                          placeholder="+254 719 208 803"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="legalMatter" className="block text-sm font-semibold text-[#003366] mb-2">
                          Legal Matter *
                        </label>
                        <select
                          id="legalMatter"
                          name="legalMatter"
                          value={formData.legalMatter}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                            errors.legalMatter
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                              : 'border-gray-200 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
                          }`}
                        >
                          <option value="">Select a practice area</option>
                          {legalMatters.map((matter) => (
                            <option key={matter} value={matter}>
                              {matter}
                            </option>
                          ))}
                        </select>
                        {errors.legalMatter && (
                          <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.legalMatter}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="urgency" className="block text-sm font-semibold text-[#003366] mb-2">
                          Urgency Level
                        </label>
                        <select
                          id="urgency"
                          name="urgency"
                          value={formData.urgency}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#BFA14A] focus:ring-2 focus:ring-[#BFA14A]/20 transition-colors"
                        >
                          <option value="normal">Normal</option>
                          <option value="urgent">Urgent</option>
                          <option value="very-urgent">Very Urgent</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-[#003366] mb-2">
                        Details of Your Legal Inquiry *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors resize-none ${
                          errors.message
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-200 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
                        }`}
                        placeholder="Please provide detailed information about your legal matter..."
                      ></textarea>
                      {errors.message && (
                        <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.message}
                        </p>
                      )}
                      <p className="mt-1 text-sm text-gray-500">
                        Minimum 20 characters ({formData.message.length}/20)
                      </p>
                    </div>

                    {status === 'error' && (
                      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-red-900 mb-1">Submission Failed</h4>
                          <p className="text-sm text-red-700">
                            There was an error submitting your inquiry. Please try again or contact us directly.
                          </p>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full bg-[#003366] text-white px-8 py-4 rounded-lg hover:bg-[#BFA14A] transition-colors font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? (
                        <>
                          <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-sm text-gray-500 text-center">
                      By submitting this form, you agree to our privacy policy and terms of service.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#003366] mb-4">Find Us Here</h2>
            <p className="text-gray-600">Located in the heart of Nairobi for easy accessibility</p>
          </div>
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.35843826736!2d36.70830424999999!3d-1.2920659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Omire Law Advocates Location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
