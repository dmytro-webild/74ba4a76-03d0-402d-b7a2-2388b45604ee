"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { Download } from "lucide-react";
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
  const handleDownload = () => {
    // Simulate video download processing for free users
    const confirmDownload = window.confirm("Download your 30-60 second video clip for free?");
    if (confirmDownload) {
        alert("Processing your high-quality clip... Your download will begin shortly.");
    }
  };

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
        { name: "Home", id: "hero" },
        { name: "Features", id: "features" },
        { name: "Pricing", id: "pricing" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="ClipGen"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{ variant: "plain" }}
      title="YouTube to Short-Form Video in Seconds"
      description="Convert any YouTube video into a 30-60 second clip perfect for TikTok, Reels, or Shorts. Just paste your link and start sharing for free."
      leftCarouselItems={[{imageSrc:"http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg?_wi=1",imageAlt:"Dashboard overview"},{imageSrc:"http://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884856.jpg",imageAlt:"Editing suite"},{imageSrc:"http://img.b2bpic.net/free-vector/banking-app-interface-concept_23-2148592792.jpg",imageAlt:"Share to social"}]}
      rightCarouselItems={[{imageSrc:"http://img.b2bpic.net/free-photo/closeup-african-american-entrepreneur-analyzing-company-profit_482257-20207.jpg",imageAlt:"UI Element 1"},{imageSrc:"http://img.b2bpic.net/free-photo/business-analytics-financial-technology-concept-generative-ai_8829-2894.jpg",imageAlt:"UI Element 2"},{imageSrc:"http://img.b2bpic.net/free-photo/view-3d-gaming-device_23-2151005796.jpg",imageAlt:"UI Element 3"}]}
      buttons={[{ text: "Get Started", href: "#contact" }, { text: "Free Download", onClick: handleDownload }]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        { id: "1", label: "Free", title: "Free 30-60s Clips", items: ["Convert to 60s clips", "No watermarks", "High-speed processing"], buttons: [{ text: "Start Free", onClick: handleDownload }] },
        { id: "2", label: "Simple", title: "One-Click Download", items: ["Download in MP4", "Optimized for social", "Instant render"], buttons: [{ text: "Start Free", onClick: handleDownload }] },
        { id: "3", label: "Smart", title: "AI Highlights", items: ["AI-driven trim", "Smart scene detection", "Auto-framing"], buttons: [{ text: "Start Free", onClick: handleDownload }] }
      ]}
      title="Simple Processing Features"
      description="Our free tools allow you to create professional content in seconds."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        { type: "text", content: "Built for Free Access" },
        { type: "image", src: "http://img.b2bpic.net/free-photo/empty-business-workplace-equipped-with-modern-tech-tools-serve-enterprise_482257-125151.jpg", alt: "Creators" }
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        { id: "basic", title: "Creator", price: "$0", period: "/free", features: ["Up to 3 clips/day", "Standard quality", "Direct download"], button: { text: "Start Free", onClick: handleDownload }, imageSrc: "http://img.b2bpic.net/free-photo/video-editor-analyzing-film-montage-computer_482257-114303.jpg" },
        { id: "pro", title: "Professional", price: "$29", period: "/mo", features: ["Unlimited videos", "AI features", "4K export"], button: { text: "Upgrade", onClick: handleDownload }, imageSrc: "http://img.b2bpic.net/free-photo/customer-relationship-management-concept_23-2150038414.jpg?_wi=2" },
        { id: "enterprise", title: "Agency", price: "$99", period: "/mo", features: ["Unlimited videos", "Bulk upload", "Priority support"], button: { text: "Contact", href: "#contact" }, imageSrc: "http://img.b2bpic.net/free-photo/empty-business-workplace-equipped-with-modern-tech-tools-serve-enterprise_482257-125151.jpg" }
      ]}
      title="Simple Pricing Plans"
      description="Get started for free or upgrade for pro features."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", title: "Love the free tier!", quote: "Creating 60s clips for free is incredible.", name: "Alex", role: "Creator", imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-working-as-photographer_23-2150506073.jpg" },
        { id: "2", title: "Fast output", quote: "Saved me so much time with the free tool.", name: "Sarah", role: "Influencer", imageSrc: "http://img.b2bpic.net/free-photo/looking-down-girl-crossing-arms-by-sitting-white-background_176474-117369.jpg" },
        { id: "3", title: "High quality", quote: "Better quality than most paid alternatives.", name: "Mike", role: "Marketing", imageSrc: "http://img.b2bpic.net/free-photo/creative-way-photograph-product_23-2148970208.jpg" }
      ]}
      title="Creators Love Us"
      description="Real results from our users."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        { id: "m1", value: "100k+", description: "Free Clips Created" },
        { id: "m2", value: "50k+", description: "Happy Creators" },
        { id: "m3", value: "4.9/5", description: "Average Rating" }
      ]}
      title="Platform Growth"
      description="Empowering the next generation of creators."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        { id: "f1", title: "Are 30-60s clips free?", content: "Yes, you can create and download them for free." },
        { id: "f2", title: "Do I need an account?", content: "No sign-up required for basic free downloads." },
        { id: "f3", title: "How do I publish?", content: "We handle the technical setup; just share your file." }
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-flowing-particles-creating-anstract-landscape-modern-technology_1048-12001.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="We make your content journey easy."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{ variant: "gradient-bars" }}
      text="Ready to launch your channel?"
      buttons={[{ text: "Start Clipping", onClick: handleDownload }]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="ClipGen"
      columns={[
        { 
          title: "Platform", 
          items: [
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" }
          ]
        },
        { 
          title: "Resources", 
          items: [
            { label: "Domain Help", href: "#" },
            { label: "Terms", href: "#" }
          ]
        }
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}