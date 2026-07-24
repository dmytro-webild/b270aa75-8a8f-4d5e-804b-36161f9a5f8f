// Created by add_section_from_catalog (FeaturesDetailedCards).

import React from 'react';
import FeaturesDetailedCards from '@/components/sections/features/FeaturesDetailedCards';

export default function ServicesSection(): React.JSX.Element {
  return (
    <div data-webild-section="services" data-section="services" id="services">
      <FeaturesDetailedCards
        items={[
          {
            title: "Recruitment",
            description: "Source and hire top talent tailored to your specific business requirements.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Business Setup",
            description: "Streamlined company formation and registration processes for a smooth start.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Corporate Services",
            description: "Comprehensive corporate governance and administrative support.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Employment Visa",
            description: "Efficient processing of work permits and employment visas for your staff.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Golden Visa",
            description: "Expert guidance on securing long-term residency through the Golden Visa program.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Open Your Bank Account",
            description: "Hassle-free assistance in opening corporate and personal bank accounts.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Accounting Services",
            description: "Professional bookkeeping, financial reporting, and tax compliance services.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Health Insurance",
            description: "Tailored medical insurance plans for individuals, families, and corporate teams.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Translation Services",
            description: "Accurate and certified translation services for legal and corporate documents.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Property Valuation",
            description: "Accurate and reliable property valuation services for commercial and residential real estate.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Authority Approval",
            description: "Efficient handling of all necessary government and regulatory authority approvals.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Notary Services",
            description: "Professional notarization of legal documents and contracts.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Attestation Services",
            description: "Secure and fast document attestation and legalization services.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Real Estate Consultancy",
            description: "Expert advice and strategic guidance for your real estate investments.",
            tags: [],
            imageSrc: ""
          },
          {
            title: "Family Visa",
            description: "Dedicated support for sponsoring and securing visas for your family members.",
            tags: [],
            imageSrc: ""
          }
        ]}
        title="Our Comprehensive Services"
        tag="Our Services"
        description="We provide end-to-end solutions to support your business and personal needs with professionalism and expertise."
      />
    </div>
  );
}