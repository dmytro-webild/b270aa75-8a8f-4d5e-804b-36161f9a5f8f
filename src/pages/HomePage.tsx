import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTabbedAccordion from '@/components/sections/faq/FaqTabbedAccordion';
import FeaturesDetailedCards from '@/components/sections/features/FeaturesDetailedCards';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import PricingMediaCards from '@/components/sections/pricing/PricingMediaCards';
import TestimonialColumnMarqueeCards from '@/components/sections/testimonial/TestimonialColumnMarqueeCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboard
      tag="Your UAE Success Partner"
      title="Build Your Vision with VIP Tracking"
      description="Expert support for company setup, corporate services, and business operations in the UAE. From visas to bank accounts, we handle the details."
      primaryButton={{
        text: "Book Consultation",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Explore Services",
        href: "#services",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/people-taking-part-business-event_23-2149346615.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesDetailedCards
      tag="Our Expertise"
      title="Comprehensive Business Solutions"
      description="We offer a full suite of services designed for long-term success."
      items={[
        {
          title: "Corporate Services",
          description: "Streamlined support for your business setup and operational needs.",
          tags: [
            "Setup",
            "Strategy",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/recruiters-review-female-candidate-cv_482257-120738.jpg",
        },
        {
          title: "Financial Excellence",
          description: "Accounting and banking services to keep your company healthy.",
          tags: [
            "Accounting",
            "Banking",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-desk-concept-with-cement-background_23-2148236872.jpg",
        },
        {
          title: "Visa & Compliance",
          description: "From employment visas to family residency, we handle all documentation.",
          tags: [
            "Visa",
            "Legal",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-checking-report-tablet_482257-120320.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="why-us" data-section="why-us">
    <SectionErrorBoundary name="why-us">
          <AboutMediaOverlay
      tag="Why VIP Tracking?"
      title="Setting a New Standard"
      description="We go beyond company formation, offering bespoke consultancy, strategic insight, and concierge-level service. You are not just starting a business — you are setting a new standard."
      imageSrc="http://img.b2bpic.net/free-photo/group-busy-managers-morning-briefing_74855-4271.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingMediaCards
      tag="Costs & Quotes"
      title="Transparent Pricing"
      description="Use our Business Setup Cost Calculator for accurate quotes."
      plans={[
        {
          tag: "Essentials",
          price: "Custom",
          period: "Quote",
          features: [
            "Company Setup",
            "Trade License",
            "Basic Support",
          ],
          primaryButton: {
            text: "Get Quote",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/business-people-discussion_53876-15843.jpg",
        },
        {
          tag: "Corporate",
          price: "Custom",
          period: "Consultation",
          features: [
            "Complete Setup",
            "Banking & Visa",
            "Corporate Services",
            "Health Insurance",
          ],
          primaryButton: {
            text: "Talk to Expert",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/business-desk-with-keyboard-report-graph-chart-pen-tablet-white-table_1423-38.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialColumnMarqueeCards
      tag="Success Stories"
      title="Trusted by Visionaries"
      description="Helping entrepreneurs across the UAE achieve their goals."
      testimonials={[
        {
          name: "Sarah Ahmed",
          role: "Entrepreneur",
          quote: "VIP Tracking made our UAE business setup seamless and stress-free.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-team-senior-man-working-cafe_1262-1704.jpg",
        },
        {
          name: "Mark Stevens",
          role: "Managing Director",
          quote: "Professional, efficient, and truly concierge-level service.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-concept-with-copy-space-office-desk-table-with-pen-focus-analysis-chart-computer-notebook-cup-coffee-desk-vintage-tone-retro-filter-selective-focus_1418-542.jpg",
        },
        {
          name: "Fatima Al-Sayed",
          role: "Creative Lead",
          quote: "Expert support through every step of our expansion.",
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-attending-business-meeting-boardroom-project-planning-marketing-strategy-people-working-with-charts-television-devices-management-presentation_482257-35943.jpg",
        },
        {
          name: "John Doe",
          role: "Founder",
          quote: "They helped us understand customs registration like no other agency.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-two-women-looking-laptop_1262-718.jpg",
        },
        {
          name: "Amira Khan",
          role: "Consultant",
          quote: "Truly reliable partner for corporate services in Dubai.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-concept-with-copy-space-office-desk-table-with-pen-focus-analysis-chart-computer-notebook-cup-coffee-desk-vintage-tone-retro-filter-selective-focus_1418-681.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTabbedAccordion
      tag="FAQs"
      title="Common Questions"
      description="Everything you need to know about starting your business in Dubai."
      categories={[
        {
          name: "Customs Registration",
          items: [
            {
              question: "What is Dubai Customs Registration?",
              answer: "It records your company with Dubai Customs to support import and export operations.",
            },
            {
              question: "Do I need a customs code?",
              answer: "Usually yes, if you move commercial goods through Dubai customs systems.",
            },
          ],
        },
        {
          name: "General",
          items: [
            {
              question: "Do you offer family visa support?",
              answer: "Yes, we provide full support for family residency and visas.",
            },
          ],
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Ready to Start?"
      text="Get a complimentary consultation today and focus on what matters most."
      primaryButton={{
        text: "Book Consultation",
        href: "#",
      }}
      secondaryButton={{
        text: "Call Us",
        href: "tel:+971000000000",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
