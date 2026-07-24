// Created by add_section_from_catalog (HeroBrand).

import React from 'react';
import HeroBrand from '@/components/sections/hero/HeroBrand';

export default function HeroSection(): React.JSX.Element {
  return (
    <div data-webild-section="hero" data-section="hero" id="hero">
      <HeroBrand
        description="Expert support for company setup, corporate services, and business operations in the UAE. From visas to bank accounts, we handle the details."
        brand="VIP Tracking"
        imageSrc="http://img.b2bpic.net/free-photo/people-taking-part-business-event_23-2149346615.jpg"
        secondaryButton={{"text":"Explore Services","href":"#services"}}
        primaryButton={{"text":"Book Consultation","href":"#contact"}}
      />
    </div>
  );
}
