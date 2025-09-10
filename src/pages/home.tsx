/* Generated from SiteSpec */
import SimpleCentered from "@/sections/SimpleCentered";
import ThreeTiersWithToggle from "@/sections/ThreeTiersWithToggle";
import OffsetWithFeatureList from "@/sections/OffsetWithFeatureList";
import WithTestimonial from "@/sections/WithTestimonial";

export default function home(){
  return (<main>
    <SimpleCentered {...{
  headline: "Welcome to Better Name Test",
  subhead: "Your journey to excellence starts here.",
  imageUrl: "https://example.com/image.jpg",
  primaryCta: {
    text: "Get Started",
    href: "/get-started"
  },
  secondaryCta: {
    text: "Learn More",
    href: "/learn-more"
  }
}} />
    <ThreeTiersWithToggle {...{
  title: "Choose Your Plan",
  subtitle: "Flexible pricing to suit your needs",
  showToggle: true,
  tiers: [
    {
      name: "Basic",
      id: "basic-plan",
      href: "/pricing/basic",
      price: {
        monthly: "$10",
        annually: "$100"
      },
      description: "Perfect for individuals starting out.",
      features: [
        "Access to basic features",
        "Email support",
        "Community access"
      ],
      mostPopular: false
    },
    {
      name: "Pro",
      id: "pro-plan",
      href: "/pricing/pro",
      price: {
        monthly: "$20",
        annually: "$200"
      },
      description: "Ideal for small teams and growing businesses.",
      features: [
        "All Basic features",
        "Priority support",
        "Advanced analytics"
      ],
      mostPopular: true
    },
    {
      name: "Enterprise",
      id: "enterprise-plan",
      href: "/pricing/enterprise",
      price: {
        monthly: "$50",
        annually: "$500"
      },
      description: "Comprehensive solutions for large organizations.",
      features: [
        "All Pro features",
        "Dedicated account manager",
        "Custom integrations"
      ],
      mostPopular: false
    }
  ]
}} />
    <OffsetWithFeatureList {...{
  title: "Key Features of Better Name Test",
  subtitle: "Why Choose Us?",
  items: [
    {
      title: "User-Friendly Interface",
      body: "Navigate effortlessly with our intuitive design, making your experience seamless.",
      icon: "user-friends"
    },
    {
      title: "24/7 Customer Support",
      body: "Get assistance anytime with our dedicated support team ready to help you.",
      icon: "headset"
    },
    {
      title: "Affordable Pricing",
      body: "Enjoy premium features at competitive prices tailored to fit your budget.",
      icon: "dollar-sign"
    },
    {
      title: "Robust Security",
      body: "Your data is safe with us, thanks to our advanced security measures.",
      icon: "shield-alt"
    }
  ]
}} />
    <WithTestimonial {...{
  headline: "What Our Customers Are Saying",
  subhead: "Real feedback from real users",
  imageUrl: "https://example.com/testimonial-image.jpg",
  primaryCta: {
    text: "Read More Testimonials",
    href: "/testimonials"
  },
  secondaryCta: {
    text: "Share Your Experience",
    href: "/share-feedback"
  }
}} />
  </main>);
}
