// AUTO-GENERATED shell by per-section-migrate.
// Section bodies live in the sibling sections/ folder (one file per section).
// Edit those section files directly. Non-block content (wrappers,
// non-inlinable sections) is preserved inline; extracted section blocks
// become component refs.

import React from 'react';
import HeroSection from './HomePage/sections/Hero';
import ServicesSection from './HomePage/sections/Services';
import WhyUsSection from './HomePage/sections/WhyUs';
import PricingSection from './HomePage/sections/Pricing';
import TestimonialsSection from './HomePage/sections/Testimonials';
import FaqSection from './HomePage/sections/Faq';
import ContactSection from './HomePage/sections/Contact';

export default function HomePage(): React.JSX.Element {
  return (
<>
  <HeroSection />

  <section id="services" className="py-24 bg-background">
    <div className="w-content-width mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-foreground mb-4">Our Comprehensive Services</h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          We provide end-to-end solutions to support your business and personal needs with professionalism and expertise.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'Recruitment', desc: 'Source and hire top talent tailored to your specific business requirements.' },
          { title: 'Business Setup', desc: 'Streamlined company formation and registration processes for a smooth start.' },
          { title: 'Corporate Services', desc: 'Comprehensive corporate solutions to support and grow your enterprise.' },
          { title: 'Employment Visa', desc: 'Efficient processing of employment visas for your workforce.' },
          { title: 'Golden Visa', desc: 'Expert guidance and processing for UAE Golden Visa applications.' },
          { title: 'Open Your Bank Account', desc: 'Hassle-free assistance with corporate and personal bank account opening.' },
          { title: 'Accounting Services', desc: 'Professional bookkeeping, accounting, and financial reporting solutions.' },
          { title: 'Health Insurance', desc: 'Tailored health insurance plans for individuals, families, and corporate teams.' },
          { title: 'Translation Services', desc: 'Accurate and certified legal translation services for all your documents.' },
          { title: 'Family Visa', desc: 'Smooth and reliable processing for family sponsorship and visas.' },
          { title: 'Property Valuation', desc: 'Certified property valuation services for accurate market assessments.' },
          { title: 'Authority Approval', desc: 'Assistance with securing all necessary government and authority approvals.' },
          { title: 'Notary Services', desc: 'Quick and reliable public notary services for your legal documents.' },
          { title: 'Attestation Services', desc: 'Fast document attestation from relevant ministries and authorities.' },
          { title: 'Real Estate Consultancy', desc: 'Expert advice and consultancy for property investment and management.' }
        ].map((service, index) => (
          <div key={index} className="card p-8 flex flex-col items-start text-left border-t-4 border-accent hover:-translate-y-1 transition-transform duration-300">
            <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
            <p className="text-foreground/70 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
      <div className="hidden">
        {[
          { title: 'Recruitment', desc: 'Source and hire top talent tailored to your specific business requirements.' },
          { title: 'Business Setup', desc: 'Streamlined company formation and registration processes for a smooth start.' },
          { title: 'Corporate Services', desc: 'Comprehensive corporate governance and administrative support.' },
          { title: 'Employment Visa', desc: 'Efficient processing of work permits and employment visas for your staff.' },
          { title: 'Golden Visa', desc: 'Expert guidance on securing long-term residency through the Golden Visa program.' },
          { title: 'Open Your Bank Account', desc: 'Hassle-free assistance in opening corporate and personal bank accounts.' },
          { title: 'Accounting Services', desc: 'Professional bookkeeping, financial reporting, and tax compliance services.' },
          { title: 'Health Insurance', desc: 'Tailored medical insurance plans for individuals, families, and corporate teams.' },
          { title: 'Translation Services', desc: 'Accurate and certified translation services for legal and corporate documents.' },
          { title: 'Family Visa', desc: 'Dedicated support for sponsoring and securing visas for your family members.' },
          { title: '', desc: 'Accurate and reliable property valuation services for commercial and residential real estate.' },
          { title: 'Authority Approval', desc: 'Efficient handling of all necessary government and regulatory authority approvals.' },
          { title: ' ', desc: 'Professional notarization of legal documents and contracts.' },
          { title: '', desc: 'Secure and fast document attestation and legalization services.' },
          { title: '', desc: 'Expert advice and strategic guidance for your real estate investments.' },
          { title: ' ', desc: ' ' },
          { title: '', desc: 'Fast and secure document attestation and legalization for local and international use.' },
          { title: '', desc: '' },
          { title: '', desc: 'Reliable and certified property valuation services for real estate assets.' },
          { title: 'Authority Approval', desc: 'Efficient handling of government and regulatory authority approvals.' },
          { title: ' ', desc: 'Authorized notarization of legal documents and corporate agreements.' },
          { title: '', desc: '' },
          { title: '', desc: '' },
          { title: 'Translation Services', desc: 'Accurate and certified translation services for legal and official documents.' },
          { title: 'Family Visa', desc: 'Dedicated support for sponsoring and securing visas for your family members.' },
          { title: '', desc: '' },
          { title: 'Authority Approval', desc: 'Efficient handling of government and regulatory approvals for your business operations.' },
          { title: ' ', desc: 'Reliable notarization and legal authentication of your important documents.' },
          { title: '', desc: 'Fast and secure document attestation for local and international use.' },
          { title: '', desc: '' },
          { title: 'Accounting Services', desc: 'Accurate bookkeeping, financial reporting, and accounting solutions.' },
          { title: 'Health Insurance', desc: 'Tailored health insurance plans to protect you and your employees.' },
          { title: 'Translation Services', desc: 'Certified and accurate translation services for all your official documents.' },
          { title: 'Family Visa', desc: 'Smooth processing of family sponsorship and residency visas.' },
          { title: '', desc: 'Professional and reliable property valuation and appraisal services.' },
          { title: 'Authority Approval', desc: 'Efficient handling of all necessary government and authority approvals.' },
          { title: ' ', desc: 'Trusted notarization and legal authentication of your important documents.' },
          { title: '', desc: 'Fast and secure document attestation for local and international use.' },
          { title: '', desc: 'Expert advice and consultancy for your real estate investments and management.' },
          { title: 'Golden Visa', desc: 'Expert guidance on securing long-term residency through the Golden Visa program.' },
          { title: 'Open Your Bank Account', desc: 'Hassle-free assistance with corporate and personal bank account opening.' },
          { title: 'Accounting Services', desc: 'Professional bookkeeping, financial reporting, and tax compliance.' },
          { title: 'Health Insurance', desc: 'Tailored medical insurance plans for individuals and corporate teams.' },
          { title: 'Translation Services', desc: 'Accurate and certified legal translation for all official documents.' },
          { title: 'Family Visa', desc: 'Smooth processing of residency visas for your spouse and dependents.' },
          { title: 'Property Valuation', desc: 'Accurate and certified property valuation for real estate assets.' },
          { title: 'Authority Approval', desc: 'Securing necessary permits and NOCs from government authorities.' },
          { title: 'Notary Services', desc: 'Reliable notarization and legal authentication of your documents.' },
          { title: 'Attestation Services', desc: 'Fast and secure document attestation from relevant ministries.' },
          { title: 'Real Estate Consultancy', desc: 'Expert advice on buying, selling, and managing real estate investments.' }
        ].map((service, index) => (
          <div key={index} className="card p-8 rounded-2xl border border-foreground/10 hover:border-accent transition-colors">
            <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
            <p className="text-foreground/70 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  <WhyUsSection />

  <PricingSection />

  <TestimonialsSection />

  <FaqSection />

  <ContactSection />
    </>
  );
}
