import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="soes"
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
              name: "Clients",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Get in Touch",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="soes"
          wordmark="soes."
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
                },
                {
                  text: "Client Success",
                  href: "#customers"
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
                  text: "Start Inquiry",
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
          copyright="© 2026 soes. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
