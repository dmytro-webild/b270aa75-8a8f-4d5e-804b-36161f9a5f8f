// Created by add_section_from_catalog (HeroBillboardBrand).

import React from 'react';
import HeroBillboardBrand from '@/components/sections/hero/HeroBillboardBrand';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroBillboardBrand
        description="Expert support for company setup, corporate services, and business operations in the UAE. From visas to bank accounts, we handle the details."
        secondaryButton={{"text":"Explore Services","href":"#services"}}
        imageSrc="http://img.b2bpic.net/free-photo/people-taking-part-business-event_23-2149346615.jpg"
        brand="VIP Tracking"
        primaryButton={{"text":"Book Consultation","href":"#contact"}}
      />
    </div>
  );
}
