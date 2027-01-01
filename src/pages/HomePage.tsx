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
  const { openBooking } = useBookingModal();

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
          tag="Website Design"
          title="Custom Websites Built for Your Business"
          description="Clean, mobile friendly websites designed to show off your work and make it easy for customers to reach you."
          primaryButton={{
            text: "Book a Free Preview",
            href: "#contact-dark-form-card",
            onClick: openBooking
          }}
          introDelay={1.2}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="At soesbe design, we focus purely on website design, crafting clean, custom sites that show off what you do and make it easy to get in touch."
          items={[
            {
              icon: "Palette",
              title: "Custom Design",
              description: "Every site is shaped around your business, your work, and the customers you want to reach."
            },
            {
              icon: "Monitor",
              title: "Built for Every Screen",
              description: "Clean, responsive layouts that look sharp and work smoothly on phones, tablets, and desktops."
            },
            {
              icon: "Layout",
              title: "Simple & Ongoing Care",
              description: "Hosting, backups, security updates, and regular edits handled so your site stays current."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Website Design"
          title="Everything Your Website Needs"
          description="One focused service: custom website design and ongoing care, with no extra bloat or complicated add ons."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/office-desktop-with-laptop-other-elements_23-2148196586.jpg"
          items={[
            {
              tag: "Design",
              title: "Custom Website Design",
              description: "Designed from scratch around your business and the work you do.",
              tags: [
                "Custom layout",
                "Your brand"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-device-with-minimalist-monochrome-background_23-2150763335.jpg",
              imageAlt: "modern clean website design laptop mockup"
            },
            {
              tag: "Responsive",
              title: "Mobile Friendly Layouts",
              description: "Pages built to look great and work smoothly on phones and desktops.",
              tags: [
                "Mobile",
                "Desktop"
              ]
            },
            {
              tag: "Contact",
              title: "Easy Ways to Reach You",
              description: "Clear contact forms, booking options, and layouts that guide visitors to get in touch.",
              tags: [
                "Contact forms",
                "Booking"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-working-desk_23-2149930932.jpg",
              imageAlt: "designer reviewing clean website layout monitor"
            },
            {
              title: "Typical Starting Cost",
              description: "Exact pricing is always given in writing before you decide.",
              value: "$100",
              valueLabel: "to get most websites started"
            },
            {
              title: "Included Monthly Care",
              description: "Handled for you once your website goes live.",
              rows: [
                {
                  label: "Hosting & backups",
                  value: "Included"
                },
                {
                  label: "Security updates",
                  value: "Included"
                },
                {
                  label: "Regular changes",
                  value: "Included"
                }
              ]
            },
            {
              title: "Locked In Monthly Plan",
              description: "Simple ongoing pricing once we agree on your site.",
              value: "$200",
              valueLabel: "typical monthly cost once live"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          linkLabel="Book a free preview"
          title="How It Works"
          items={[
            {
              title: "Free Google Meet Preview",
              tag: "Step 1",
              description: "Pick a time that works for you. We'll hop on a quick Google Meet and show you what your website could look like.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/adult-engaging-virtual-workshop-course-via-online-teleconference_482257-118899.jpg",
              imageAlt: "laptop video call bright workspace desk"
            },
            {
              title: "Custom Build & Revisions",
              tag: "Step 2",
              description: "We build your website around your business and make changes together before launch. Nothing goes live until you approve it.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-with-ecological-landing-page-coffee-table_23-2151903287.jpg",
              imageAlt: "minimalist website design layout laptop screen"
            },
            {
              title: "Launch & Ongoing Support",
              tag: "Step 3",
              description: "Your site goes live with hosting, security updates, backups, repairs, and regular changes to keep everything current.",
              href: "#contact-dark-form-card",
              imageSrc: "https://img.b2bpic.net/free-photo/office-desk-with-computer-screen-desk-chair_23-2148821883.jpg",
              imageAlt: "clean modern desk desktop monitor website"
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
            title: "Ready to see your free preview?",
            description: "Pick a time for a quick Google Meet and see what your new website could look like.",
            cta: {
              text: "Book a Free Preview",
              href: "#contact-dark-form-card",
              onClick: openBooking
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
