// Created by add_section_from_catalog (ContactSplitForm).

import React from 'react';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';

export default function ContactSection(): React.JSX.Element {
  return (
    <div data-webild-section="contact" data-section="contact" id="contact">
      <ContactSplitForm
        textarea={{"name":"message","required":true,"placeholder":"How can we help you?","rows":4}}
        inputs={[{"type":"text","required":true,"name":"name","placeholder":"Your Name"},{"required":true,"name":"email","placeholder":"Your Email","type":"email"},{"type":"tel","placeholder":"Your Phone","name":"phone","required":false}]}
        tag="Ready to Start?"
        title="Get in Touch"
        description="Get a complimentary consultation today and focus on what matters most."
        buttonText="Book Consultation"
        imageSrc="https://storage.googleapis.com/webild/users/user_3FrkobVG3pm97GBHxyqXnFNGVkS/uploaded-1784914299536-6o1le3a4.png"
      />
    </div>
  );
}
