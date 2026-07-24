// Created by add_section_from_catalog (FeaturesDetailedCards).

import React from 'react';
import FeaturesDetailedCards from '@/components/sections/features/FeaturesDetailedCards';

export default function ServicesSection(): React.JSX.Element {
  return (
    <div data-webild-section="services" data-section="services" id="services">
      <FeaturesDetailedCards
        items={[{"description":"Source and hire top talent tailored to your specific business requirements.","tags":[],"title":"Recruitment"},{"tags":[],"title":"Business Setup","description":"Streamlined company formation and registration processes for a smooth start."},{"description":"Comprehensive corporate governance and administrative support.","title":"Corporate Services","tags":[]},{"description":"Efficient processing of work permits and employment visas for your staff.","tags":[],"title":"Employment Visa"},{"description":"Expert guidance on securing long-term residency through the Golden Visa program.","title":"Golden Visa","tags":[]},{"tags":[],"title":"Open Your Bank Account","description":"Hassle-free assistance in opening corporate and personal bank accounts."},{"title":"Accounting Services","tags":[],"description":"Professional bookkeeping, financial reporting, and tax compliance services."},{"tags":[],"title":"Health Insurance","description":"Tailored medical insurance plans for individuals, families, and corporate teams."},{"title":"Translation Services","tags":[],"description":"Accurate and certified translation services for legal and corporate documents."},{"title":"Property Valuation","tags":[],"description":"Accurate and reliable property valuation services for commercial and residential real estate."},{"description":"Efficient handling of all necessary government and regulatory authority approvals.","tags":[],"title":"Authority Approval"},{"description":"Professional notarization of legal documents and contracts.","title":"Notary Services","tags":[]},{"description":"Secure and fast document attestation and legalization services.","tags":[],"title":"Attestation Services"},{"description":"Expert advice and strategic guidance for your real estate investments.","tags":[],"title":"Real Estate Consultancy"}]}
        title="Our Comprehensive Services"
        tag="Our Services"
        description="We provide end-to-end solutions to support your business and personal needs with professionalism and expertise."
      />
    </div>
  );
}
