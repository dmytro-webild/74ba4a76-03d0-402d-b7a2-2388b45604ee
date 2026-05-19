"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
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
      brandName="ClipGen"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="YouTube to Short-Form Video in Seconds"
      description="Convert any YouTube video into a 30-60 second clip perfect for TikTok, Reels, or Shorts. Just paste your link and start sharing."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg?_wi=1",
          imageAlt: "Dashboard overview",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884856.jpg",
          imageAlt: "Editing suite",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-vector/banking-app-interface-concept_23-2148592792.jpg",
          imageAlt: "Share to social",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-typing-laptop-sitting-home-with-automation-lighting-system-using-voice-controlled-sma_482257-2844.jpg",
          imageAlt: "Export quality",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg",
          imageAlt: "Fast processing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cosmic-background-with-blue-laser-lights_181624-15764.jpg",
          imageAlt: "User friendly",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-african-american-entrepreneur-analyzing-company-profit_482257-20207.jpg",
          imageAlt: "UI Element 1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-analytics-financial-technology-concept-generative-ai_8829-2894.jpg",
          imageAlt: "UI Element 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-gaming-device_23-2151005796.jpg",
          imageAlt: "UI Element 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-walking-evening-outside-street_1303-17048.jpg",
          imageAlt: "UI Element 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-data-center-computer-scientist-using-tablet-deploying-servers-network-hardware-it_482257-135612.jpg",
          imageAlt: "UI Element 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/extreme-close-up-shot-worker-server-hub-using-tablet_482257-90062.jpg",
          imageAlt: "UI Element 6",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-male-personal-shopper-working_23-2148924153.jpg",
          alt: "Creator 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-looks-through-blinds-early-morning-sunlight_169016-17897.jpg",
          alt: "Creator 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/videographer-smiling-camera-working-computer-editing-video-footage-audio-app-sitting-mo_482257-2649.jpg",
          alt: "Creator 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-filming-with-professional-camera_23-2149066314.jpg",
          alt: "Creator 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-blogger-girl-is-looking-camera-by-crossing-arms-white-background_176474-117365.jpg",
          alt: "Creator 5",
        },
      ]}
      avatarText="Join 50k+ creators"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/close-up-it-professional-using-tablet-building-ai-algorithms_482257-92639.jpg",
          alt: "Tech Logo 1",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/hacker-presenting-smartphone-template_23-2148165870.jpg",
          alt: "Tech Logo 2",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150165975.jpg",
          alt: "Tech Logo 3",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/laptop-screen-with-technical-information_53876-101869.jpg",
          alt: "Tech Logo 4",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/gradient-dark-mode-app-template_23-2150513316.jpg",
          alt: "Tech Logo 5",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "1",
          label: "Fast",
          title: "Rapid Conversion",
          items: [
            "Convert to 60s clips",
            "Instant preview generation",
            "Smart scene detection",
          ],
        },
        {
          id: "2",
          label: "Simple",
          title: "One-Click Download",
          items: [
            "Download in MP4",
            "Optimized for social",
            "High bitrate quality",
          ],
        },
        {
          id: "3",
          label: "Smart",
          title: "AI Highlights",
          items: [
            "AI-driven trim",
            "Smart captioning",
            "Auto-framing tech",
          ],
        },
      ]}
      title="Simple Processing Features"
      description="Designed for maximum efficiency and ease of use."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Built for Creators",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/empty-business-workplace-equipped-with-modern-tech-tools-serve-enterprise_482257-125151.jpg",
          alt: "Creators",
        },
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          title: "Creator",
          price: "$9",
          period: "/mo",
          features: [
            "10 videos/mo",
            "Basic trim",
            "Standard quality",
          ],
          button: {
            text: "Start",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/video-editor-analyzing-film-montage-computer_482257-114303.jpg",
          imageAlt: "fast processing speed tech",
        },
        {
          id: "pro",
          title: "Professional",
          price: "$29",
          period: "/mo",
          features: [
            "50 videos/mo",
            "AI features",
            "4K export",
          ],
          button: {
            text: "Upgrade",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg?_wi=2",
          imageAlt: "fast processing speed tech",
        },
        {
          id: "enterprise",
          title: "Agency",
          price: "$99",
          period: "/mo",
          features: [
            "Unlimited videos",
            "Bulk upload",
            "Priority support",
          ],
          button: {
            text: "Contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/empty-business-workplace-equipped-with-modern-tech-tools-serve-enterprise_482257-125151.jpg",
          imageAlt: "fast processing speed tech",
        },
      ]}
      title="Choose Your Plan"
      description="Simple pricing for all your content needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Game changer",
          quote: "Converted my entire archive in days.",
          name: "Alex",
          role: "YouTuber",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-working-as-photographer_23-2150506073.jpg",
        },
        {
          id: "2",
          title: "Fast results",
          quote: "So much faster than editing by hand.",
          name: "Sarah",
          role: "Influencer",
          imageSrc: "http://img.b2bpic.net/free-photo/looking-down-girl-crossing-arms-by-sitting-white-background_176474-117369.jpg",
        },
        {
          id: "3",
          title: "Best tool ever",
          quote: "Great quality and super fast output.",
          name: "Mike",
          role: "Marketing",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-way-photograph-product_23-2148970208.jpg",
        },
        {
          id: "4",
          title: "Essential kit",
          quote: "Saved me hours of tedious work.",
          name: "Chris",
          role: "Creator",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-male-with-blue-headphones_23-2148181480.jpg",
        },
        {
          id: "5",
          title: "Simple interface",
          quote: "Love the UI, very intuitive design.",
          name: "Jessica",
          role: "Social Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/jolly-woman-filming-vlog-pointing-finger-high-tech-camera_482257-110272.jpg",
        },
      ]}
      title="Loved by Creators"
      description="See what our users think."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "100k+",
          description: "Videos Created",
        },
        {
          id: "m2",
          value: "50k+",
          description: "Happy Creators",
        },
        {
          id: "m3",
          value: "4.9/5",
          description: "Average Rating",
        },
      ]}
      title="Platform Growth"
      description="Stats that matter for our community."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How fast is it?",
          content: "Most videos process in under 60 seconds.",
        },
        {
          id: "f2",
          title: "Can I edit?",
          content: "Yes, our tool includes intuitive trim options.",
        },
        {
          id: "f3",
          title: "What quality?",
          content: "We support 1080p and 4K output options.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-flowing-particles-creating-anstract-landscape-modern-technology_1048-12001.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Got questions? We have answers."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to transform your content?"
      buttons={[
        {
          text: "Get Started",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="ClipGen"
      columns={[
        {
          title: "Platform",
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
          title: "Resources",
          items: [
            {
              label: "Help",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
