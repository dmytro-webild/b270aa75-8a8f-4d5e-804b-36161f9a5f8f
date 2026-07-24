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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          { title: 'Property Valuation', desc: 'Accurate and reliable property valuation services for commercial and residential real estate.' },
          { title: 'Authority Approval', desc: 'Efficient handling of all necessary government and regulatory authority approvals.' },
          { title: 'Notary Services', desc: 'Professional notarization of legal documents and contracts.' },
          { title: 'Attestation Services', desc: 'Secure and fast document attestation and legalization services.' },
          { title: 'Real Estate Consultancy', desc: 'Expert advice and strategic guidance for your real estate investments.' },
          { title: 'Notary Services', desc: 'Professional notarization of legal documents, contracts, and agreements.' },
          { title: 'Attestation Services', desc: 'Fast and secure document attestation and legalization for local and international use.' },
          { title: 'Real Estate Consultancy', desc: 'Expert advice and strategic guidance for real estate investments and management.' },
          { title: 'Property Valuation', desc: 'Reliable and certified property valuation services for real estate assets.' },
          { title: 'Authority Approval', desc: 'Efficient handling of government and regulatory authority approvals.' },
          { title: 'Notary Services', desc: 'Authorized notarization of legal documents and corporate agreements.' },
          { title: 'Attestation Services', desc: 'Fast and secure document attestation and legalization services.' },
          { title: 'Real Estate Consultancy', desc: 'Expert advice and consultancy for real estate investments and management.' },
          { title: 'Translation Services', desc: 'Accurate and certified translation services for legal and official documents.' },
          { title: 'Family Visa', desc: 'Dedicated support for sponsoring and securing visas for your family members.' },
          { title: 'Property Valuation', desc: 'Expert assessment and accurate valuation of residential and commercial properties.' },
          { title: 'Authority Approval', desc: 'Efficient handling of government and regulatory approvals for your business operations.' },
          { title: 'Notary Services', desc: 'Reliable notarization and legal authentication of your important documents.' },
          { title: 'Attestation Services', desc: 'Fast and secure document attestation for local and international use.' },
          { title: 'Real Estate Consultancy', desc: 'Strategic advice and market insights for property investment and management.' },
          { title: 'Accounting Services', desc: 'Accurate bookkeeping, financial reporting, and accounting solutions.' },
          { title: 'Health Insurance', desc: 'Tailored health insurance plans to protect you and your employees.' },
          { title: 'Translation Services', desc: 'Certified and accurate translation services for all your official documents.' },
          { title: 'Family Visa', desc: 'Smooth processing of family sponsorship and residency visas.' },
          { title: 'Property Valuation', desc: 'Professional and reliable property valuation and appraisal services.' },
          { title: 'Authority Approval', desc: 'Efficient handling of all necessary government and authority approvals.' },
          { title: 'Notary Services', desc: 'Trusted notarization and legal authentication of your important documents.' },
          { title: 'Attestation Services', desc: 'Fast and secure document attestation for local and international use.' },
          { title: 'Real Estate Consultancy', desc: 'Expert advice and consultancy for your real estate investments and management.' },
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
          { title: 'Real Estate Consultancy', desc: 'Expert advice on buying, selling, and managing real estate investments.' },
          { title: 'Corporate Services', desc: 'Comprehensive administrative and corporate support for your organization.' },
          { title: 'Employment Visa', desc: 'Efficient processing of work permits and employment visas for your staff.' },
          { title: 'Golden Visa', desc: 'Expert guidance through the Golden Visa application and residency process.' },
          { title: 'Bank Account Opening', desc: 'Hassle-free assistance in setting up corporate and personal bank accounts.' },
          { title: 'Accounting Services', desc: 'Accurate bookkeeping, financial reporting, and tax compliance solutions.' },
          { title: 'Health Insurance', desc: 'Tailored medical insurance plans to protect you and your employees.' },
          { title: 'Translation Services', desc: 'Certified legal and corporate document translation by certified experts.' },
          { title: 'Family Visa', desc: 'Dedicated support for sponsoring and securing visas for your family members.' },
          { title: 'Property Valuation', desc: 'Accurate and certified real estate valuation for commercial and residential properties.' },
          { title: 'Authority Approval', desc: 'Navigating government regulations to secure necessary business approvals.' },
          { title: 'Notary Services', desc: 'Reliable notarization and legal authentication of your important documents.' },
          { title: 'Attestation Services', desc: 'Fast and secure document attestation and legalization for official use.' },
          { title: 'Real Estate Consultancy', desc: 'Strategic advice and market insights for your property investments.' }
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
