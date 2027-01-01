import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";
import { BookingModalProvider } from "@/components/booking/BookingModal";
import { useBookingModal } from "@/components/booking/bookingContext";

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
              name: "Solutions",
              href: "#gallery-tilt-cards"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Book a Call",
            href: "#contact-dark-form-card",
            onClick: openBooking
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
                  text: "Solutions",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "About Us",
                  href: "#about"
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
              title: "Connect",
              links: [
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Twitter",
                  href: "#"
                },
                {
                  text: "GitHub",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact & Legal",
              links: [
                {
                  text: "Email us",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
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
