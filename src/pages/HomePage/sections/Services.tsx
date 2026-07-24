// Created by add_section_from_catalog (FeaturesMediaCards).

import React from 'react';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';
import TextAnimation from '@/components/ui/TextAnimation';
import ScrollReveal from '@/components/ui/ScrollReveal';
import Tag from '@/components/ui/Tag';

const services = [
  {
    title: "Recruitment",
    description: "Source and hire top talent tailored to your specific business requirements.",
    className: "md:col-span-2 md:row-span-2"
  },
  {
    title: "Business Setup",
    description: "Streamlined company formation and registration processes for a smooth start.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Corporate Services",
    description: "Comprehensive corporate governance and administrative support.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Employment Visa",
    description: "Efficient processing of work permits and employment visas for your staff.",
    className: "md:col-span-2 md:row-span-1"
  },
  {
    title: "Golden Visa",
    description: "Expert guidance on securing long-term residency through the Golden Visa program.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Open Your Bank Account",
    description: "Hassle-free assistance in opening corporate and personal bank accounts.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Accounting Services",
    description: "Professional bookkeeping, financial reporting, and tax compliance services.",
    className: "md:col-span-2 md:row-span-2"
  },
  {
    title: "Health Insurance",
    description: "Tailored medical insurance plans for individuals, families, and corporate teams.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Translation Services",
    description: "Accurate and certified translation services for legal and corporate documents.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Property Valuation",
    description: "Accurate and reliable property valuation services for commercial and residential real estate.",
    className: "md:col-span-2 md:row-span-1"
  },
  {
    title: "Authority Approval",
    description: "Efficient handling of all necessary government and regulatory authority approvals.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Notary Services",
    description: "Professional notarization of legal documents and contracts.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Attestation Services",
    description: "Secure and fast document attestation and legalization services.",
    className: "md:col-span-2 md:row-span-1"
  },
  {
    title: "Real Estate Consultancy",
    description: "Expert advice and strategic guidance for your real estate investments.",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    title: "Family Visa",
    description: "Dedicated support for sponsoring and securing visas for your family members.",
    className: "md:col-span-1 md:row-span-1"
  }
];

export default function ServicesSection(): React.JSX.Element {
  return (
    <div data-webild-section="services" data-section="services" id="services" className="bg-background">
      <div className="w-content-width mx-auto">
        <div className="flex flex-col items-center text-center">
          <ScrollReveal variant="fade-blur">
            <Tag text="Our Services" className="mb-4" />
          </ScrollReveal>
          <TextAnimation 
            text="Our Comprehensive Services" 
            variant="fade-blur" 
            tag="h2" 
            className="text-4xl md:text-5xl font-bold text-foreground mb-6" 
            gradientText={false} 
          />
          <ScrollReveal variant="fade-blur" delay={0.2}>
            <p className="text-lg text-accent max-w-content-width mx-auto">
              We provide end-to-end solutions to support your business and personal needs with professionalism and expertise.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {services.map((service, index) => (
            <ScrollReveal 
              key={index} 
              variant="fade-blur"
              delay={index * 0.05} 
              className={`card p-6 flex flex-col justify-end relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300 ${service.className ||''}`}
            >
              <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-accent">{service.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}