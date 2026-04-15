import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'How much do your legal services cost?',
      answer: 'Our fees vary depending on the complexity and nature of your case. We offer transparent pricing and provide detailed cost estimates during your initial consultation. We also offer flexible payment plans for select services.'
    },
    {
      question: 'How long does it take to process a work permit in Kenya?',
      answer: 'Work permit processing typically takes 4-12 weeks, depending on the type of permit and completeness of documentation. We work closely with immigration authorities to expedite the process and keep you informed at every stage.'
    },
    {
      question: 'What documents do I need for property conveyancing?',
      answer: 'Essential documents include the title deed, ID copies of both parties, KRA PIN certificates, land rates clearance, and consent to transfer from relevant authorities. We provide a comprehensive checklist during consultation.'
    },
    {
      question: 'Do you offer free initial consultations?',
      answer: 'We offer a complimentary 15-minute phone consultation to discuss your legal needs and determine how we can assist you. This allows us to understand your case and provide an accurate quote for our services.'
    },
    {
      question: 'What areas of Kenya do you serve?',
      answer: 'While our main office is in Nairobi, we serve clients throughout Kenya including Mombasa, Kisumu, Nakuru, and other major cities. We also handle cases in regional courts and tribunals across the country.'
    },
    {
      question: 'How quickly can you respond to urgent legal matters?',
      answer: 'We understand that some legal matters are time-sensitive. For urgent cases, we offer same-day consultations and can mobilize our team within 24 hours. Contact us immediately for urgent legal assistance.'
    },
    {
      question: 'Can you help with business registration and compliance?',
      answer: 'Yes, we provide comprehensive corporate services including company registration, business name registration, tax compliance, regulatory filings, and ongoing corporate governance support for businesses of all sizes.'
    },
    {
      question: 'What is your success rate in litigation cases?',
      answer: 'We maintain a strong track record with over 85% favorable outcomes in litigation matters. However, each case is unique, and we provide honest assessments based on the specific merits and circumstances of your case.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#F4F4F4]/50">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/10 rounded-full mb-6">
            <HelpCircle className="w-4 h-4 text-[#BFA14A]" />
            <span className="text-[#BFA14A] font-semibold text-sm">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-[#777777] max-w-2xl mx-auto">
            Find answers to common questions about our legal services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-[#BFA14A]/20"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-semibold text-[#003366] group-hover:text-[#BFA14A] transition-colors pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-[#BFA14A] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6 text-[#777777] leading-relaxed border-t border-[#F4F4F4] pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#777777] mb-6">
            Don't see your question answered?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#BFA14A] text-white rounded-lg font-semibold hover:bg-[#234F1E] transition-all duration-300 hover:shadow-xl"
          >
            Contact Us Directly
          </a>
        </div>
      </div>
    </section>
  );
}
