"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="gradient-bordered"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Dt3eSb097trcwHPObwm9CDwI0p/uploaded-1779088015388-mgu5gb32.png"
      brandName="Tarakki Lelo"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Tarakki Lelo"
      description="The ultimate partner for influencer-led growth. We bridge the gap between brands and creators to accelerate your market success."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/strategy-new-business-launch-plan-concept_53876-148021.jpg",
          imageAlt: "Growth strategy",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-pretty-young-girl-ready-blog_23-2148586321.jpg",
          imageAlt: "Growth strategy 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/female-fashion-blogger-streaming-home-with-smartphone_23-2148771594.jpg",
          imageAlt: "Growth strategy 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-graphics-assortment_23-2148991199.jpg",
          imageAlt: "Growth strategy 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-growth-strategy-concept_53876-127411.jpg",
          imageAlt: "Growth strategy 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-writing-planning-business-strategy_53876-16015.jpg",
          imageAlt: "Growth strategy 6",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Influencer Marketing for Scalable Growth"
      description="Tarakki Lelo simplifies the complexities of influencer outreach, helping you scale your campaigns with precision, data, and creativity."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Campaign Management",
          description: "Streamline your influencer workflow from discovery to payment.",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-holding-smartphone-social-media-concept_23-2150208236.jpg",
        },
        {
          title: "Data Analytics",
          description: "Real-time metrics to measure every campaign performance.",
          imageSrc: "http://img.b2bpic.net/free-photo/hands-with-smartphone-documents_1150-94.jpg",
        },
        {
          title: "Influencer Matching",
          description: "Find influencers that perfectly align with your brand voice.",
          imageSrc: "http://img.b2bpic.net/free-photo/open-notebook-with-colorful-icons_1134-424.jpg",
        },
      ]}
      title="Powerful Growth Features"
      description="Tools designed to make your marketing smarter and faster."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Marketing at Scale"
      tag="Our Impact"
      metrics={[
        {
          id: "1",
          value: "500+",
          description: "Influencers Onboarded",
        },
        {
          id: "2",
          value: "$10M+",
          description: "ROI Generated",
        },
        {
          id: "3",
          value: "1.2k+",
          description: "Campaigns Launched",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "starter",
          name: "Starter",
          price: "$999",
          features: [
            "10 Influencers",
            "Analytics Dashboard",
            "Email Support",
          ],
          buttons: [
            {
              text: "Select Starter",
              href: "#contact",
            },
          ],
        },
        {
          id: "pro",
          name: "Pro",
          price: "$2999",
          features: [
            "50 Influencers",
            "Advanced Metrics",
            "Priority Support",
            "Strategy Call",
          ],
          buttons: [
            {
              text: "Select Pro",
              href: "#contact",
            },
          ],
        },
        {
          id: "enterprise",
          name: "Enterprise",
          price: "Custom",
          features: [
            "Unlimited Influencers",
            "White Glove Support",
            "Custom Strategy",
            "API Access",
          ],
          buttons: [
            {
              text: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Growth-Ready Pricing"
      description="Simple plans designed for startups and established brands."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          handle: "@marketingLead",
          testimonial: "Tarakki Lelo transformed our brand awareness overnight.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-financier-showing-smartphone_1262-3117.jpg",
        },
        {
          id: "2",
          name: "Sarah J.",
          handle: "@growthNinja",
          testimonial: "Scalable, fast, and incredibly reliable results.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6626.jpg",
        },
        {
          id: "3",
          name: "Mike B.",
          handle: "@brandManager",
          testimonial: "The best influencer matching tool I have used.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-bearded-young-reporter-with-photo-camera-dark-photo-studio_613910-3843.jpg",
        },
        {
          id: "4",
          name: "Jenny L.",
          handle: "@ceo",
          testimonial: "Exceptional ROI and support team.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-male-personal-shopper-working_23-2148924139.jpg",
        },
        {
          id: "5",
          name: "David W.",
          handle: "@founder",
          testimonial: "Tarakki Lelo is the gold standard for marketing.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-organizing-live-shop_23-2149947439.jpg",
        },
      ]}
      showRating={true}
      title="What Brands Say"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "How do you vet influencers?",
          content: "We use a rigorous multi-stage vetting process.",
        },
        {
          id: "2",
          title: "What platforms do you support?",
          content: "All major social media platforms supported.",
        },
        {
          id: "3",
          title: "Is there a trial period?",
          content: "Yes, get in touch to discuss your pilot project.",
        },
      ]}
      title="Common Questions"
      faqsAnimation="slide-up"
      description="Have questions? We've got answers."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Ready to Start?"
      description="Reach out and let's supercharge your influencer marketing strategy today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/lifestyle-technology-concept-portrait-cheerful-happy-ginger-red-hair-girl-with-joyful-exc_1258-120331.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Tarakki Lelo"
      bottomRightText="All Rights Reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
