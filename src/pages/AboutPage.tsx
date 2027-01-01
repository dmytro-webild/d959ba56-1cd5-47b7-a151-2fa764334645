import AboutUsSection from "@/components/sections/about/AboutUsSection";
import { useBookingModal } from "@/components/booking/bookingContext";

export default function AboutPage() {
  const { openBooking } = useBookingModal();

  return (
    <div
      id="about-us"
      data-webild-section="AboutPage"
      data-section="about-us"
    >
      <AboutUsSection
        className="pt-[clamp(7rem,10vw,9.5rem)]"
        tag="About"
        title="About Soesbe Design"
        titleTag="h1"
        immediate
        surface="background"
        lead="Soesbe Design is a web design company run by Colin Soesbe. We work with businesses everywhere."
        paragraphs={[
          "We kept seeing the same thing: businesses with great work and great reviews, but no website to show for it. So that's what we do. We build clean, custom websites that show people your work and make it easy to contact you.",
          "You work directly with Colin from the first call to launch and after. No call centers, no tech talk and no getting passed around. Need something changed? Just send a message.",
        ]}
        pillars={[
          {
            icon: "Code2",
            title: "Built for You",
            description: "A custom website made around your business, not a generic template.",
          },
          {
            icon: "Smartphone",
            title: "Easy to Use",
            description: "Customers can see your work, read your reviews and contact you from any phone.",
          },
          {
            icon: "ShieldCheck",
            title: "Taken Care Of",
            description: "We handle hosting, updates and changes so you can focus on your work.",
          },
        ]}
        primaryCta={{
          text: "Book a Free Preview",
          href: "#contact-dark-form-card",
          onClick: () => openBooking("website-preview"),
        }}
        secondaryCta={{
          text: "Back to Home",
          href: "/",
        }}
      />
    </div>
  );
}
