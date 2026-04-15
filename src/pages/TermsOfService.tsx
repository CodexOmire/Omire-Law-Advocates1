import { FileText, Scale, AlertCircle } from 'lucide-react';
import SEOHead from '../components/SEOHead';

export default function TermsOfService() {
  return (
    <div className="pt-20">
      <SEOHead
        title="Terms of Service - Omire Law Advocates"
        description="Read our terms of service to understand the terms and conditions for using Omire Law Advocates' legal services and website."
        keywords="terms of service, legal terms, service agreement, client terms"
        canonicalUrl="https://omirelawadvocates.co.ke/terms-of-service"
      />

      <section className="py-20 bg-gradient-to-b from-[#F4F4F4] to-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/10 rounded-full mb-6">
              <FileText className="w-4 h-4 text-[#BFA14A]" />
              <span className="text-[#BFA14A] font-semibold text-sm">Legal Terms</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
              Terms of Service
            </h1>
            <p className="text-lg text-[#777777]">
              Last Updated: October 9, 2025
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4 flex items-center gap-3">
                <Scale className="w-6 h-6 text-[#BFA14A]" />
                Agreement to Terms
              </h2>
              <p className="text-[#777777] leading-relaxed">
                By accessing or using the services of Omire Law Advocates ("we," "our," or "us"), you agree to be bound by these Terms of Service. If you do not agree with these terms, please do not use our services or website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                No Attorney-Client Relationship
              </h2>
              <p className="text-[#777777] leading-relaxed">
                Viewing this website, submitting a contact form, or sending us an email does not create an attorney-client relationship. An attorney-client relationship is established only through a signed engagement letter or retainer agreement. Until such time, any information you provide is not protected by attorney-client privilege.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Legal Services
              </h2>
              <div className="space-y-4 text-[#777777] leading-relaxed">
                <p>
                  Our legal services are provided in accordance with the Laws of Kenya and are subject to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>The Advocates Act and Rules made thereunder</li>
                  <li>The Law Society of Kenya's Code of Standards and Guidance</li>
                  <li>Professional ethics and conduct requirements</li>
                  <li>Terms outlined in individual engagement letters</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Fees and Payment
              </h2>
              <ul className="list-disc list-inside space-y-3 text-[#777777] leading-relaxed ml-4">
                <li>Legal fees will be outlined in your engagement letter and may be based on hourly rates, fixed fees, or contingency arrangements</li>
                <li>Payment terms will be specified in your engagement letter</li>
                <li>We reserve the right to cease work if payments are not made as agreed</li>
                <li>You are responsible for all disbursements, court fees, and third-party costs</li>
                <li>Late payment may incur interest charges as specified in the engagement letter</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Client Responsibilities
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                As a client, you agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#777777] leading-relaxed ml-4">
                <li>Provide complete, accurate, and timely information</li>
                <li>Respond promptly to requests for information or documentation</li>
                <li>Attend scheduled meetings and court appearances</li>
                <li>Follow legal advice and instructions provided</li>
                <li>Pay fees and costs as agreed</li>
                <li>Inform us immediately of any changes in circumstances affecting your matter</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Confidentiality
              </h2>
              <p className="text-[#777777] leading-relaxed">
                We are bound by strict professional duties of confidentiality. All information shared with us in the course of legal representation is confidential and protected by attorney-client privilege, subject to limited exceptions required by law or professional conduct rules.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Limitation of Liability
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                While we strive to provide excellent legal services, we cannot guarantee specific outcomes. Our liability is limited as follows:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#777777] leading-relaxed ml-4">
                <li>We are not liable for outcomes beyond our reasonable control</li>
                <li>We are not responsible for decisions made by courts, tribunals, or third parties</li>
                <li>Our liability is subject to professional indemnity insurance coverage</li>
                <li>Claims must be brought within the time limits specified by law</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Conflicts of Interest
              </h2>
              <p className="text-[#777777] leading-relaxed">
                We conduct conflict checks before accepting new matters. If a conflict of interest arises during representation, we will inform you promptly and discuss appropriate steps, which may include withdrawal from representation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Termination of Services
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                Either party may terminate the attorney-client relationship subject to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#777777] leading-relaxed ml-4">
                <li>Written notice as specified in the engagement letter</li>
                <li>Payment of all fees and costs incurred up to the termination date</li>
                <li>Compliance with professional obligations regarding withdrawal</li>
                <li>Transfer of files and cooperation in transition to new counsel if applicable</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Website Use and Content
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                The information on this website is for general informational purposes only and does not constitute legal advice. You should not rely on website content for making legal decisions without consulting an attorney.
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#777777] leading-relaxed ml-4">
                <li>Content may not reflect the most current legal developments</li>
                <li>Information may not be applicable to your specific situation</li>
                <li>We reserve the right to modify website content without notice</li>
                <li>Unauthorized use or reproduction of content is prohibited</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Intellectual Property
              </h2>
              <p className="text-[#777777] leading-relaxed">
                All content on this website, including text, graphics, logos, and software, is the property of Omire Law Advocates or its licensors and is protected by Kenyan and international intellectual property laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Complaints and Dispute Resolution
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                If you have concerns about our services:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[#777777] leading-relaxed ml-4">
                <li>Contact us directly to discuss and resolve the issue</li>
                <li>If unresolved, you may file a formal complaint with the Law Society of Kenya</li>
                <li>Disputes regarding fees may be referred to taxation by the court</li>
                <li>These terms are governed by the laws of Kenya</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Governing Law and Jurisdiction
              </h2>
              <p className="text-[#777777] leading-relaxed">
                These Terms of Service are governed by the laws of Kenya. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts of Kenya.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Changes to Terms
              </h2>
              <p className="text-[#777777] leading-relaxed">
                We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services constitutes acceptance of the modified terms.
              </p>
            </section>

            <section className="bg-[#FFF3CD] border-l-4 border-amber-500 p-6 rounded">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-900 mb-2">Important Notice</h3>
                  <p className="text-amber-800 text-sm leading-relaxed">
                    These terms provide a general framework for our services. Specific terms applicable to your matter will be outlined in your individual engagement letter, which will govern in case of any conflict with these general terms.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Contact Information
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                For questions about these Terms of Service, please contact:
              </p>
              <div className="bg-[#F4F4F4] rounded-lg p-6 space-y-2 text-[#777777]">
                <p><strong className="text-[#003366]">Omire Law Advocates</strong></p>
                <p>Concert House, Wood Avenue</p>
                <p>P.O Box 1536-00100, Nairobi, Kenya</p>
                <p>Email: info@omirelawadvocates.co.ke</p>
                <p>Phone: +254 719 208 803</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
