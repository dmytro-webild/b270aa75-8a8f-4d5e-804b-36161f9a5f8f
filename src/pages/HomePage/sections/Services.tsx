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
        items={[
          {
            title: "Recruitment",
            description: "Source and hire top talent tailored to your specific business requirements.",
            imageSrc: ""
          },
          {
            title: "Business Setup",
            description: "Streamlined company formation and registration processes for a smooth start.",
            imageSrc: ""
          },
          {
            title: "Corporate Services",
            description: "Comprehensive corporate governance and administrative support.",
            imageSrc: ""
          },
          {
            title: "Employment Visa",
            description: "Efficient processing of work permits and employment visas for your staff.",
            imageSrc: ""
          },
          {
            title: "Golden Visa",
            description: "Expert guidance on securing long-term residency through the Golden Visa program.",
            imageSrc: ""
          },
          {
            title: "Open Your Bank Account",
            description: "Hassle-free assistance in opening corporate and personal bank accounts.",
            imageSrc: ""
          },
          {
            title: "Accounting Services",
            description: "Professional bookkeeping, financial reporting, and tax compliance services.",
            imageSrc: ""
          },
          {
            title: "Health Insurance",
            description: "Tailored medical insurance plans for individuals, families, and corporate teams.",
            imageSrc: ""
          },
          {
            title: "Translation Services",
            description: "Accurate and certified translation services for legal and corporate documents.",
            imageSrc: ""
          },
          {
            title: "Property Valuation",
            description: "Accurate and reliable property valuation services for commercial and residential real estate.",
            imageSrc: ""
          },
          {
            title: "Authority Approval",
            description: "Efficient handling of all necessary government and regulatory authority approvals.",
            imageSrc: ""
          },
          {
            title: "Notary Services",
            description: "Professional notarization of legal documents and contracts.",
            imageSrc: ""
          },
          {
            title: "Attestation Services",
            description: "Secure and fast document attestation and legalization services.",
            imageSrc: ""
          },
          {
            title: "Real Estate Consultancy",
            description: "Expert advice and strategic guidance for your real estate investments.",
            imageSrc: ""
          },
          {
            title: "Family Visa",
            description: "Dedicated support for sponsoring and securing visas for your family members.",
            imageSrc: ""
          }
        ]}
      />
    </div>
  );
}