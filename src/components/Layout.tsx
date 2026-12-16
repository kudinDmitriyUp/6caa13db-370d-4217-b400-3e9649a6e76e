import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Lumi Yoga"
          cta={{
            text: "Explore classes",
            href: "#services"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="Lumi Yoga"
          phone="+358 9 612 3456"
          email="hello@lumiyoga.fi"
          address={[
            "Aleksanterinkatu 15",
            "00100 Helsinki, Finland"
          ]}
          columns={[
            {
              title: "Classes",
              links: [
                {
                  text: "Morning Flow",
                  href: "#services"
                },
                {
                  text: "Yin Yoga",
                  href: "#services"
                },
                {
                  text: "Private Classes",
                  href: "#services"
                }
              ]
            },
            {
              title: "Studio",
              links: [
                {
                  text: "Our Story",
                  href: "#about"
                },
                {
                  text: "Teachers",
                  href: "#team-framed-portraits"
                },
                {
                  text: "Before You Visit",
                  href: "#faq-plus-accordion"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Contact Studio",
                  href: "#contact-plum-form"
                },
                {
                  text: "Student Reviews",
                  href: "#testimonial"
                }
              ]
            }
          ]}
          legal="© 2026 Lumi Yoga. Helsinki, Finland. All rights reserved."
          toTopText="Back to top"
        />
      </footer>
    </div>
  );
}
