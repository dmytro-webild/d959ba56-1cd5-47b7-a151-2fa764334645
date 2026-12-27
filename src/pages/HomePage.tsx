import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="soes"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Development Agency"
          title="Architecting Digital Experiences"
          description="We build premium, performant websites for forward-thinking brands."
          primaryButton={{
            text: "Start a project",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/portrait-smiley-woman_23-2149022644.jpg"
          imageAlt="laptop screen with search bar"
          introDelay={1.2}
          kpis={[
            {
              label: "Conversion lift",
              value: "+200%",
              delta: "+45%",
              trend: [
                10,
                14,
                18,
                22,
                28,
                34,
                40
              ]
            },
            {
              label: "Avg page speed",
              value: "1.2s",
              delta: "-0.8s"
            },
            {
              label: "Uptime rate",
              value: "99.9%",
              trend: [
                99,
                99,
                99,
                99,
                99
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="At soes, we fuse cutting-edge technology with high-end design aesthetics to create digital solutions that perform at scale."
          items={[
            {
              icon: "Code2",
              title: "Flawless Code",
              description: "Delivering clean engineering and intuitive user interfaces that convert effectively."
            },
            {
              icon: "Layers",
              title: "High-End Design",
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
          description="Premium development services designed for high-impact brands."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/corridor-server-room-data-center_181624-61663.jpg"
          items={[
            {
              tag: "Architecture",
              title: "Web Application Architecture",
              description: "Scalable full-stack systems engineered for performance.",
              tags: [
                "Full-stack",
                "Cloud"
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
              tag: "E-Commerce",
              title: "Headless Commerce",
              description: "Fast storefronts engineered for global scale.",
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
          linkLabel="Inquire about service"
          title="Comprehensive Solutions"
          items={[
            {
              title: "Frontend Engineering",
              tag: "Engineering",
              description: "High-performance React and Next.js interfaces built for speed and responsiveness.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/solar-panels-male-worker-analyzing-performance-data-laptop-optimizing-efficiency_482257-135442.jpg",
              imageAlt: "Solar panels male worker analyzing performance data on laptop and optimizing efficiency"
            },
            {
              title: "API Strategy",
              tag: "Architecture",
              description: "Robust backend infrastructure design and scalable third-party integrations.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-server-facility-operating-advanced-ai-tasks-3d-rendering_482257-124597.jpg",
              imageAlt: "Modern server facility operating advanced AI tasks 3D rendering"
            },
            {
              title: "UI/UX Fidelity",
              tag: "Design",
              description: "Pixel-perfect implementation of complex digital product design systems.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/man-switching-bulbs-using-voice-command-tablet_482257-8730.jpg",
              imageAlt: "Man switching on bulbs using voice command on tablet"
            },
            {
              title: "SEO Architecture",
              tag: "Optimization",
              description: "Building clean technical site structures for search engine visibility and dominance.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg",
              imageAlt: "Financial application UI on PC screen showing company revenue"
            },
            {
              title: "Performance Audit",
              tag: "Speed",
              description: "Optimizing loading times, lighthouse scores, and vital website metrics.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-business-chart-wood-background_1150-6648.jpg",
              imageAlt: "Flat lay business chart on wood background"
            },
            {
              title: "Cloud Strategy",
              tag: "Infrastructure",
              description: "Reliable automated deployment pipelines and secure hosting architecture.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/data-center-with-server-racks-corridor-room-3d-render-digital-data-cloud-technology_482257-27722.jpg",
              imageAlt: "Data center with server racks in a corridor room. 3D render of digital data and cloud technology"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Reviews"
          title="Client Success"
          items={[
            {
              company: "Nexus Corp",
              quote: "soes rebuilt our flagship enterprise platform with exceptional craftsmanship. Page load times dropped drastically and our digital team velocity doubled.",
              name: "Abigail Shaw",
              role: "VP Product",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-businesswoman-calling_23-2147707170.jpg",
              imageAlt: "Modern businesswoman calling",
              stats: [
                {
                  label: "Conversion Lift",
                  value: "200%"
                },
                {
                  label: "Avg Page Speed",
                  value: "1.2s"
                }
              ]
            },
            {
              company: "Apex Design",
              quote: "The technical execution and editorial refinement soes brought to our web presence set a brand new benchmark across our industry.",
              name: "Callum Okafor",
              role: "CEO",
              imageSrc: "https://img.b2bpic.net/free-photo/man-portrait-posing-loft-modern-space_158595-5366.jpg",
              imageAlt: "Man portrait posing in a loft modern space",
              stats: [
                {
                  label: "Uptime Reliability",
                  value: "99.9%"
                },
                {
                  label: "Avg Page Speed",
                  value: "1.2s"
                }
              ]
            },
            {
              company: "Stellar Media",
              quote: "Working with soes was effortless. They transformed our complex web architecture into a clean, high-performance web experience.",
              name: "Priya Bennett",
              role: "CMO",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-businesswoman-her-employees-background_1262-20305.jpg",
              imageAlt: "Portrait of happy businesswoman and her employees in background",
              stats: [
                {
                  label: "Conversion Lift",
                  value: "200%"
                },
                {
                  label: "Uptime Reliability",
                  value: "99.9%"
                }
              ]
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
              title: "What is the timeline for a custom build?",
              description: "Typical projects range between 4-12 weeks depending on scale and complexity."
            },
            {
              title: "Do you offer maintenance?",
              description: "Yes, we provide ongoing performance monitoring and updates post-launch."
            },
            {
              title: "What technologies do you use?",
              description: "We specialize in React, Next.js, Node.js, and cloud-native solutions."
            },
            {
              title: "How do you optimize site performance?",
              description: "We engineer lean codebases and server-side rendering, delivering an average page speed of 1.2s and 99.9% uptime reliability."
            },
            {
              title: "How do we start a project with soes?",
              description: "Submit an inquiry through our contact form. Our team will schedule a strategy call to define scope, goals, and technical requirements."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Have a custom project in mind?",
            description: "Reach out to Priya Bennett and our team for tailored web solutions.",
            cta: {
              text: "Send inquiry",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-confident-businesswoman-office_23-2148452664.jpg",
            imageAlt: "Portrait of confident businesswoman at the office"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          submitText="Send Inquiry"
          successText="Thank you. We will review your inquiry shortly."
          sendingText="Sending inquiry..."
          errorText="Not sent. Please try again."
          fields={{
            name: "Name",
            email: "Email",
            company: "Company",
            message: "Project Scope"
          }}
          placeholders={{
            name: "Your name",
            email: "hello@example.com",
            company: "Your company",
            message: "Tell us about your project vision and goals."
          }}
          title="Start Your Project Inquiry"
        />
      </div>
    </>
  );
}
