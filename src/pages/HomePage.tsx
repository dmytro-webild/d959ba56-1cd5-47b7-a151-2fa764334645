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
          title="At soesbe design, we fuse cutting edge technology with high end design aesthetics to create digital solutions that perform at scale."
          items={[
            {
              icon: "Code2",
              title: "Flawless Code",
              description: "Delivering clean engineering and intuitive user interfaces that convert effectively."
            },
            {
              icon: "Layers",
              title: "High End Design",
              description: "Fusing sophisticated design aesthetics with scalable architecture tailored to your goals."
            },
            {
              icon: "Zap",
              title: "Perform at Scale",
              description: "We treat every project as a partnership, ensuring work scales with your business."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Capabilities"
          title="What We Deliver"
          description="Custom website builds at the core, backed by scalable solutions for growing brands."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/corridor-server-room-data-center_181624-61663.jpg"
          items={[
            {
              tag: "Main Offer",
              title: "Custom Website Builds",
              description: "Fully custom, mobile-friendly websites built to look sharp, load fast, and make it easy for customers to reach you.",
              tags: [
                "Custom Design",
                "Mobile Ready"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/modern-data-center-corridor-with-server-racks-bright-lights_84443-87069.jpg",
              imageAlt: "Modern Data Center Corridor with Server Racks and Bright Lights"
            },
            {
              tag: "Content",
              title: "Custom CMS Integration",
              description: "Tailored content management for modern publishing.",
              tags: [
                "Modular",
                "Editing"
              ]
            },
            {
              tag: "E Commerce",
              title: "Online Stores & E-Commerce",
              description: "Fast online storefronts engineered for global scale.",
              tags: [
                "Scalable",
                "Fast"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-working-her-office_23-2149402409.jpg",
              imageAlt: "Young woman working in her office"
            },
            {
              title: "Conversion Optimization",
              description: "Measurable growth achieved across web projects.",
              value: "200%",
              valueLabel: "average conversion lift"
            },
            {
              title: "Performance Standards",
              description: "Key operational benchmarks across every build.",
              rows: [
                {
                  label: "Average page speed",
                  value: "1.2s"
                },
                {
                  label: "Uptime reliability",
                  value: "99.9%"
                },
                {
                  label: "Conversion lift",
                  value: "200%"
                }
              ]
            },
            {
              title: "Enterprise Reliability",
              description: "Continuous automated testing and guaranteed uptime.",
              value: "99.9%",
              valueLabel: "uptime reliability"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Specialized Offers"
          title="Advanced Services"
          description="Need more than a custom website? Explore our technical and growth-focused services below."
          linkLabel="Inquire about service"
          items={[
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
