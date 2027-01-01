import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";
import { BookingModalProvider } from "@/components/booking/BookingModal";
import { useBookingModal } from "@/components/booking/bookingContext";
import SupportChatWidget from "@/components/chat/SupportChatWidget";
import { CONTACT_EMAIL } from "@/components/chat/agencyKnowledge";

function LayoutShell() {
  const { openBooking } = useBookingModal();

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="soesbe design"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          secondaryCta={{
            text: "Contact",
            href: "/contact"
          }}
          cta={{
            text: "Book a Call",
            href: "#contact-dark-form-card",
            onClick: () => openBooking("website-preview")
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="soesbe design"
          wordmark="soesbe design."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Contact",
                  href: "/contact"
                }
              ]
            },
            {
              title: "Agency",
              links: [
                {
                  text: "FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Book a Free Preview",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Overview",
                  href: "#home"
                }
              ]
            },
            {
              title: "Contact & Legal",
              links: [
                {
                  text: "Email us",
                  href: `mailto:${CONTACT_EMAIL}`
                },
                {
                  text: "Privacy Policy",
                  href: "/privacy-policy"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 soesbe design. All rights reserved."
          topText="Back to top"
        />
      </footer>
      <SupportChatWidget />
    </div>
  );
}

export default function Layout() {
  return (
    <BookingModalProvider>
      <LayoutShell />
    </BookingModalProvider>
  );
}
