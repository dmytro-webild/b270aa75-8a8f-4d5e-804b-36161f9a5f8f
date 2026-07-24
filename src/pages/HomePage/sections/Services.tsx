// Created by add_section_from_catalog (FeaturesMediaCards).

import React from 'react';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';

export default function ServicesSection(): React.JSX.Element {
  return (
    <div data-webild-section="services" data-section="services" id="services">
      <FeaturesMediaCards
        title="Our Comprehensive Services"
        tag="Our Services"
        description="We provide end-to-end solutions to support your business and personal needs with professionalism and expertise."
        items={[{"description":"Source and hire top talent tailored to your specific business requirements.","title":"Recruitment"},{"description":"Streamlined company formation and registration processes for a smooth start.","title":"Business Setup"},{"description":"Comprehensive corporate governance and administrative support.","title":"Corporate Services"},{"title":"Employment Visa","description":"Efficient processing of work permits and employment visas for your staff."},{"description":"Expert guidance on securing long-term residency through the Golden Visa program.","title":"Golden Visa"},{"title":"Open Your Bank Account","description":"Hassle-free assistance in opening corporate and personal bank accounts."},{"description":"Professional bookkeeping, financial reporting, and tax compliance services.","title":"Accounting Services"},{"title":"Health Insurance","description":"Tailored medical insurance plans for individuals, families, and corporate teams."},{"title":"Translation Services","description":"Accurate and certified translation services for legal and corporate documents."},{"description":"Accurate and reliable property valuation services for commercial and residential real estate.","title":"Property Valuation"},{"title":"Authority Approval","description":"Efficient handling of all necessary government and regulatory authority approvals."},{"description":"Professional notarization of legal documents and contracts.","title":"Notary Services"},{"description":"Secure and fast document attestation and legalization services.","title":"Attestation Services"},{"description":"Expert advice and strategic guidance for your real estate investments.","title":"Real Estate Consultancy"},{"description":"Dedicated support for sponsoring and securing visas for your family members.","title":"Family Visa"}]}
      />
    </div>
  );
}
