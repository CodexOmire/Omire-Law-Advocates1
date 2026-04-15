import { useState } from 'react';
import { Send, Phone, Mail, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { submitContactInquiry } from '../lib/supabase';

export default function EnhancedContactForm() {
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
    <section className="py-20 bg-[#F4F4F4]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="inline-flex items-center px-4 py-2 bg-[#BFA14A]/10 rounded-full mb-4">
              <span className="text-[#BFA14A] font-semibold text-sm">Get In Touch</span>
            </div>
            <h2 className="text-4xl font-bold text-[#003366] mb-6">
              Request a Legal Consultation
            </h2>
            <p className="text-lg text-[#777777] mb-8 leading-relaxed">
              Our experienced legal team is ready to assist you with your legal matters across Kenya. Fill out the form and we'll get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#003366] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#003366] mb-1">Call Us Directly</h3>
                  <p className="text-[#777777] mb-2">Available Monday - Friday, 9:00 AM - 5:00 PM EAT</p>
                  <a href="tel:+254719208803" className="text-[#BFA14A] font-semibold hover:text-[#234F1E] transition-colors">
                    +254 719 208 803
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#003366] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#003366] mb-1">Email Us</h3>
                  <p className="text-[#777777] mb-2">For detailed inquiries and document sharing</p>
                  <a href="mailto:info@omirelawadvocates.co.ke" className="text-[#BFA14A] font-semibold hover:text-[#234F1E] transition-colors">
                    info@omirelawadvocates.co.ke
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#003366] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#003366] mb-1">Visit Our Office</h3>
                  <p className="text-[#777777]">
                    Concert House, Wood Avenue<br />
                    P.O Box 1536-00100<br />
                    Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#003366] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#003366] mb-1">Business Hours</h3>
                  <p className="text-[#777777]">
                    Monday - Friday: 9:00 AM - 5:00 PM<br />
                    Saturday: By Appointment Only<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-10">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-[#003366] mb-4">Thank You!</h3>
                <p className="text-[#777777] mb-8">
                  Your inquiry has been received. Our legal team will contact you within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="btn-primary"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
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
                        : 'border-[#003366]/20 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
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
                          : 'border-[#003366]/20 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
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
                          : 'border-[#003366]/20 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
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
                          : 'border-[#003366]/20 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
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
                      className="w-full px-4 py-3 border-2 border-[#003366]/20 rounded-lg focus:outline-none focus:border-[#BFA14A] focus:ring-2 focus:ring-[#BFA14A]/20 transition-colors"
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
                        : 'border-[#003366]/20 focus:border-[#BFA14A] focus:ring-[#BFA14A]/20'
                    }`}
                    placeholder="Please provide detailed information about your legal matter..."
                  ></textarea>
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.message}
                    </p>
                  )}
                  <p className="mt-1 text-sm text-[#777777]">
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
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-sm text-[#777777] text-center">
                  By submitting this form, you agree to our privacy policy and terms of service.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
