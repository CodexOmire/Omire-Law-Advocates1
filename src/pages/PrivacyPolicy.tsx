import { Shield, Lock, Eye, FileText } from 'lucide-react';
import SEOHead from '../components/SEOHead';

export default function PrivacyPolicy() {
  return (
    <div className="pt-20">
      <SEOHead
        title="Privacy Policy - Omire Law Advocates"
        description="Read our privacy policy to understand how Omire Law Advocates collects, uses, and protects your personal information in compliance with Kenya Data Protection Act."
        keywords="privacy policy, data protection Kenya, legal privacy, client confidentiality"
        canonicalUrl="https://omirelawadvocates.co.ke/privacy-policy"
      />

      <section className="py-20 bg-gradient-to-b from-[#F4F4F4] to-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/10 rounded-full mb-6">
              <Shield className="w-4 h-4 text-[#BFA14A]" />
              <span className="text-[#BFA14A] font-semibold text-sm">Legal Information</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg text-[#777777]">
              Last Updated: October 9, 2025
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4 flex items-center gap-3">
                <Lock className="w-6 h-6 text-[#BFA14A]" />
                Introduction
              </h2>
              <p className="text-[#777777] leading-relaxed">
                Omire Law Advocates ("we," "our," or "us") is committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our legal services, in compliance with the Kenya Data Protection Act, 2019.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4 flex items-center gap-3">
                <FileText className="w-6 h-6 text-[#BFA14A]" />
                Information We Collect
              </h2>
              <div className="space-y-4 text-[#777777] leading-relaxed">
                <div>
                  <h3 className="font-semibold text-[#003366] mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Name, email address, phone number, and mailing address</li>
                    <li>Professional information and business details</li>
                    <li>Legal matter details and case information</li>
                    <li>Communication records and correspondence</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-[#003366] mb-2">Automatically Collected Information</h3>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>IP address, browser type, and device information</li>
                    <li>Pages visited and time spent on our website</li>
                    <li>Referring website addresses</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4 flex items-center gap-3">
                <Eye className="w-6 h-6 text-[#BFA14A]" />
                How We Use Your Information
              </h2>
              <ul className="list-disc list-inside space-y-3 text-[#777777] leading-relaxed ml-4">
                <li>To provide and maintain our legal services</li>
                <li>To communicate with you about your legal matters</li>
                <li>To process payments and manage billing</li>
                <li>To send you important updates and legal notifications</li>
                <li>To improve our website and services</li>
                <li>To comply with legal and regulatory obligations</li>
                <li>To protect against fraud and unauthorized access</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Attorney-Client Privilege
              </h2>
              <p className="text-[#777777] leading-relaxed">
                All information shared with us in the course of legal representation is protected by attorney-client privilege and professional confidentiality rules. We maintain strict protocols to ensure the confidentiality of all client communications and case materials.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Information Sharing and Disclosure
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#777777] leading-relaxed ml-4">
                <li>With your explicit consent</li>
                <li>With courts, tribunals, and regulatory authorities as required by law</li>
                <li>With trusted service providers who assist in our operations (under strict confidentiality agreements)</li>
                <li>To protect our rights, property, or safety, or that of our clients or others</li>
                <li>In connection with business transfers or mergers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Data Security
              </h2>
              <p className="text-[#777777] leading-relaxed">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, access controls, and regular security assessments.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Your Rights Under the Kenya Data Protection Act
              </h2>
              <ul className="list-disc list-inside space-y-2 text-[#777777] leading-relaxed ml-4">
                <li>Right to access your personal data</li>
                <li>Right to rectification of inaccurate data</li>
                <li>Right to erasure of data in certain circumstances</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
                <li>Right to withdraw consent</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Data Retention
              </h2>
              <p className="text-[#777777] leading-relaxed">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. Client files are maintained in accordance with the Law Society of Kenya record retention requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Cookies and Tracking Technologies
              </h2>
              <p className="text-[#777777] leading-relaxed">
                Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand user preferences. You can control cookie settings through your browser preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Children's Privacy
              </h2>
              <p className="text-[#777777] leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Changes to This Privacy Policy
              </h2>
              <p className="text-[#777777] leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the updated policy on our website with a new "Last Updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Contact Us
              </h2>
              <p className="text-[#777777] leading-relaxed mb-4">
                If you have questions about this Privacy Policy or wish to exercise your data protection rights, please contact us:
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
