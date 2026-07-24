// Created by add_section_from_catalog (FaqSimple).

import React from 'react';
import FaqSimple from '@/components/sections/faq/FaqSimple';

export default function FaqSection(): React.JSX.Element {
  return (
    <div data-webild-section="faq" data-section="faq" id="faq">
      <FaqSimple
        description="Everything you need to know about starting your business in Dubai."
        items={[{"answer":"We help you choose the most suitable license based on your business activity and goals.","question":"Which business license is right for me?"},{"answer":"Yes. Many UAE business structures allow 100% foreign ownership, depending on your business activity and jurisdiction.","question":"Can I own 100% of my company?"},{"answer":"The setup timeline varies depending on the license type and required approvals, but we aim to complete the process as efficiently as possible.","question":"How long does it take to set up a company?"},{"answer":"The required documents depend on your business activity and company type. Our team will guide you through every step.","question":"What documents do I need to start a business?"},{"answer":"We provide expert guidance, transparent processes, and end-to-end support to help you establish your business with confidence.","question":"Why choose VIP TRACKING?"}]}
        title="Common Questions"
        tag="FAQs"
      />
    </div>
  );
}
