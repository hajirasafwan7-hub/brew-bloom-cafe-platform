import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/lib/seo/metadata";

const footerLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/bloom", label: "Loyalty" },
];

export function SiteFooter() {
  return (
    <footer className="mt-section-gap border-t border-outline-variant/30 bg-surface-container-low">
      <Container className="py-section-gap">
        <div className="grid gap-gutter md:grid-cols-3">
          <div>
            <p className="font-display text-headline-sm text-primary">
              {siteConfig.name}
            </p>
            <p className="mt-stack-md font-sans text-body-md text-on-surface-variant">
              {siteConfig.description}
            </p>
          </div>
          <div>
            <h2 className="font-sans text-label-md font-semibold tracking-wide text-on-surface">
              Explore
            </h2>
            <ul className="mt-stack-md space-y-stack-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-body-md text-on-surface-variant hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-label-md font-semibold tracking-wide text-on-surface">
              Visit
            </h2>
            <address className="mt-stack-md not-italic font-sans text-body-md text-on-surface-variant">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}, {siteConfig.address.region}{" "}
              {siteConfig.address.postalCode}
              <br />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-primary">
                {siteConfig.phone}
              </a>
            </address>
          </div>
        </div>
        <p className="mt-stack-lg border-t border-outline-variant/30 pt-stack-lg text-center font-sans text-label-sm text-on-surface-variant">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Slow living, brewed daily.
        </p>
      </Container>
    </footer>
  );
}
