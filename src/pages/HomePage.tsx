import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactBookingSection from "@/components/booking/ContactBookingSection";
import { useBookingModal } from "@/components/booking/bookingContext";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  const { openBooking, setSelectedService } = useBookingModal();

  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="soesbe design"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Website Development"
          title="Architecting Digital Experiences"
          description="We build premium, performant websites for forward thinking brands."
          primaryButton={{
            text: "Book a Free Preview",
            href: "#contact-dark-form-card",
            onClick: () => openBooking("website-preview")
          }}
          introDelay={1.2}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="You're good at what you do. Your website should show it."
          items={[
            {
              icon: "Code2",
              title: "Built for You",
              description: "A custom website made around your business, not a generic template."
            },
            {
              icon: "Smartphone",
              title: "Easy to Use",
              description: "Customers can see your work, read your reviews and contact you from any phone."
            },
            {
              icon: "ShieldCheck",
              title: "Taken Care Of",
              description: "We handle hosting, updates and changes so you can focus on your work."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Included"
          title="What You Get"
          description="We build it, launch it and take care of it."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/corridor-server-room-data-center_181624-61663.jpg"
          items={[
            {
              tag: "Web Design",
              title: "Custom Website",
              description: "A custom, mobile friendly website built around your business, not a generic template, designed to look sharp, load fast, and show off your work.",
              details: "From domain setup and SSL security to hosting, updates, backups, and repairs, we take care of the technical side so you never have to. We walk through changes with you before launch, nothing goes live until you approve it, and your name, logo, photos, and domain always stay yours.",
              cta: {
                text: "Book a Free Preview Call",
                href: "#contact-dark-form-card",
                onClick: () => openBooking("website-preview")
              },
              tags: [
                "Custom Design",
                "Mobile Ready",
                "Built Around You"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/modern-data-center-corridor-with-server-racks-bright-lights_84443-87069.jpg",
              imageAlt: "Modern Data Center Corridor with Server Racks and Bright Lights"
            },
            {
              tag: "Mobile Friendly",
              title: "Easy to Contact",
              description: "Customers can see your work, read your reviews, and call, text, or message you from any phone.",
              tags: [
                "Works on Any Phone",
                "Quick Inquiries"
              ]
            },
            {
              tag: "Ongoing Care",
              title: "We Handle the Rest",
              description: "Hosting, updates, backups, repairs, and regular changes are covered so you can focus on your work.",
              rows: [
                {
                  label: "Hosting & backups",
                  value: "Included"
                },
                {
                  label: "Security & updates",
                  value: "Included"
                },
                {
                  label: "Regular changes",
                  value: "Included"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="More Options"
          title="Other Services"
          description="Need more than a custom website? Explore our other services below."
          linkLabel="Inquire about service"
          items={[
            {
              title: "Custom CMS Integration",
              tag: "Content",
              description: "Tailored content management for teams that need to publish and edit pages easily.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("cms-integration"),
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345396.jpg",
              imageAlt: "clean website dashboard on laptop"
            },
            {
              title: "Online Stores & E-Commerce",
              tag: "E-Commerce",
              description: "Fast online storefronts built to sell products, subscriptions, or local pickup.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("ecommerce"),
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-working-her-office_23-2149402409.jpg",
              imageAlt: "Young woman working in her office"
            },
            {
              title: "Frontend Engineering",
              tag: "Engineering",
              description: "High performance React and Next.js interfaces built for speed and responsiveness.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("frontend-engineering"),
              imageSrc: "https://img.b2bpic.net/free-photo/solar-panels-male-worker-analyzing-performance-data-laptop-optimizing-efficiency_482257-135442.jpg",
              imageAlt: "Solar panels male worker analyzing performance data on laptop and optimizing efficiency"
            },
            {
              title: "API Strategy",
              tag: "Architecture",
              description: "Robust backend infrastructure design and scalable third party integrations.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("api-strategy"),
              imageSrc: "https://img.b2bpic.net/free-photo/modern-server-facility-operating-advanced-ai-tasks-3d-rendering_482257-124597.jpg",
              imageAlt: "Modern server facility operating advanced AI tasks 3D rendering"
            },
            {
              title: "UI/UX Fidelity",
              tag: "Design",
              description: "Pixel perfect implementation of complex digital product design systems.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("ui-ux-fidelity"),
              imageSrc: "https://img.b2bpic.net/free-photo/man-switching-bulbs-using-voice-command-tablet_482257-8730.jpg",
              imageAlt: "Man switching on bulbs using voice command on tablet"
            },
            {
              title: "SEO Architecture",
              tag: "Optimization",
              description: "Building clean technical site structures for search engine visibility and dominance.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("seo"),
              imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg",
              imageAlt: "Financial application UI on PC screen showing company revenue"
            },
            {
              title: "Performance Audit",
              tag: "Speed",
              description: "Optimizing loading times, lighthouse scores, and vital website metrics.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("performance-audit"),
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-business-chart-wood-background_1150-6648.jpg",
              imageAlt: "Flat lay business chart on wood background"
            },
            {
              title: "Cloud Strategy",
              tag: "Infrastructure",
              description: "Reliable automated deployment pipelines and secure hosting architecture.",
              href: "#contact-dark-form-card",
              onClick: () => setSelectedService("cloud-strategy"),
              imageSrc: "https://img.b2bpic.net/free-photo/data-center-with-server-racks-corridor-room-3d-render-digital-data-cloud-technology_482257-27722.jpg",
              imageAlt: "Data center with server racks in a corridor room. 3D render of digital data and cloud technology"
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Common Queries"
          title="Frequently Asked"
          highlight="Questions"
          items={[
            {
              title: "How much does a website cost?",
              description: "Most websites are $100 to get started and $200 a month once the site is live. Every project is different, so the price can vary depending on what you need. You'll get your exact price in writing before you decide, and once we agree on it, your monthly price is locked in."
            },
            {
              title: "What do I get for the monthly price?",
              description: "Hosting, security updates, backups, repairs if something stops working, and regular changes to keep your site current. If you need more, we can build a bigger plan around it."
            },
            {
              title: "What comes with the website?",
              description: "It depends on your business and what you want it to do. Every website is custom built, works great on phones, and makes it easy for customers to see your work and contact you. Need more pages, online booking or other features? We can add them to your plan."
            },
            {
              title: "Can I ask for changes before it goes live?",
              description: "Yes. We'll go over it with you and make changes before launch. Nothing goes live until you approve it. Bigger extras are priced in writing first."
            },
            {
              title: "How long does it take?",
              description: "Usually about 7 days once we have your setup fee, photos and business details. Waiting on materials, feedback or approval adds time."
            },
            {
              title: "Am I locked into a long contract?",
              description: "No. We sign a simple agreement, and you can cancel anytime by email or text. Your service runs until the end of the month you've paid for."
            },
            {
              title: "Who owns the website?",
              description: "Your name, logo, photos and domain are always yours. The website becomes yours after 24 monthly payments. If you cancel before then, it comes down when your paid month ends, or you can keep it by paying the remaining months."
            },
            {
              title: "Will a website get me more customers?",
              description: "No one can honestly guarantee that. What we can promise is quality work: a professional website that shows off what you do, builds trust when people look you up, and makes it easy to contact you."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Have a custom project in mind?",
            description: "Reach out to our team for tailored web solutions.",
            cta: {
              text: "Book a Free Preview",
              href: "#contact-dark-form-card",
              onClick: () => openBooking("website-preview")
            }
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactBookingSection />
      </div>
    </>
  );
}
