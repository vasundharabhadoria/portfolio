import { Reveal } from "@/components/animations/reveal";
import { ContactLink } from "@/components/ui/contact-link";
import { siteConfig } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="flex min-h-screen flex-col items-center justify-center px-[8vw] py-[10vh] text-center"
    >
      <Reveal className="mb-14 max-w-prose">
        <div className="mb-4 text-sm font-medium uppercase tracking-[0.18em] text-moss">
          Contact
        </div>
        <h2 className="text-[clamp(32px,4.2vw,52px)]">Let&apos;s talk</h2>
        <p className="mx-auto mt-4 max-w-[440px] text-[16px] leading-relaxed text-text-secondary">
          Open to full-time roles and internships in software engineering.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="flex flex-wrap justify-center gap-4">
        {siteConfig.social.map((link) => (
          <ContactLink key={link.label} link={link} />
        ))}
      </Reveal>
    </section>
  );
}
