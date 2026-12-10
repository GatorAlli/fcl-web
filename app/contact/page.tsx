import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { Suspense } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import { DisplayText } from "@/components/site/display-text";
import { ContactForm } from "@/components/site/contact-form";
import { businessDetails } from "@/lib/business-details";
export const metadata = sitePageMetadata(
  "/contact",
  pageCopy.contact.title,
  pageCopy.contact.description,
);

const officeRow =
  "grid grid-cols-[120px_minmax(0,1fr)] items-baseline gap-6 max-desktop:grid-cols-[128px_minmax(0,1fr)] max-phone:grid-cols-[minmax(0,1fr)] max-phone:gap-2";
const formHeading =
  "mb-5 font-impact font-normal text-[clamp(32.4px,3.15vw,45px)] phone:text-[clamp(27.54px,2.68vw,38.25px)] leading-[1] tracking-[-0.035em] max-desktop:text-[39.6px] phone:max-desktop:text-[33.66px] max-phone:text-[31.5px] supports-[text-box:trim-start_cap_alphabetic]:[text-box:trim-start_cap_alphabetic]";
const phoneLink = "inline-flex min-h-11 items-center text-ink hover:text-link";

export default function Contact() {
  return (
    <PageCanvas id="main" className="font-contact-ui">
      <div className="grid min-h-[calc(100svh_-_72px)] grid-cols-[minmax(0,48fr)_minmax(0,52fr)] items-stretch [--contact-seam-space:clamp(40px,4vw,64px)] [--contact-top-space:64px] max-desktop:min-h-0 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:[--contact-top-space:48px] max-phone:[--contact-top-space:32px]">
        <section
          className="min-w-0 bg-paper pt-[var(--contact-top-space)] pr-[var(--contact-seam-space)] pb-14 pl-gutter text-ink max-desktop:px-gutter max-desktop:pb-[var(--contact-top-space)]"
          aria-labelledby="contact-heading"
        >
          <header>
            <h1
              id="contact-heading"
              className="font-impact text-[clamp(50.4px,5.04vw,72px)] leading-[1] font-normal tracking-[-0.045em] supports-[text-box:trim-start_cap_alphabetic]:[text-box:trim-start_cap_alphabetic] max-desktop:text-[clamp(43.2px,7.2vw,64.8px)] max-phone:text-[calc(clamp(36px,9.72vw,50.4px)-0.9px)] phone:text-[clamp(42.84px,4.28vw,61.2px)] phone:max-desktop:text-[clamp(36.72px,6.12vw,55.08px)]"
            >
              <DisplayText text="Let's talk" />
              <br />
              <DisplayText text="engineering" />
            </h1>
            <p className="m-0 max-w-[35ch] text-[clamp(20.9px,1.93vw,24.2px)] leading-[1.28] max-desktop:max-w-[50ch] max-phone:text-[19.8px] phone:text-[15.4px]">
              <AnimatedCopy>
                Tell us about your building, your systems and what needs to work
                better.
              </AnimatedCopy>
            </p>
          </header>
          <div className="mt-10 max-desktop:max-w-[680px] max-phone:mt-8">
            <p className="m-0 mb-3 text-[17.6px] leading-[19px] max-phone:text-[16.5px]">
              <AnimatedCopy>Start a conversation</AnimatedCopy>
            </p>
            <a
              className="mb-4 block w-fit max-w-full font-contact-ui text-[clamp(26px,2.7vw,40px)] leading-[1] font-bold tracking-[-0.03em] max-phone:text-[25px]"
              href="mailto:info@felixbd.com"
              data-analytics-event="contact_email_click"
            >
              <AnimatedCopy>info@felixbd.com</AnimatedCopy>
            </a>
            <a
              className="inline-block py-2 font-data text-[clamp(17px,1.6vw,21px)] leading-[1.2] font-normal text-ink hover:text-link max-phone:text-[16px]"
              href={`tel:${businessDetails.phone}`}
              data-analytics-event="contact_phone_click"
            >
              <AnimatedCopy>+880 1711688680</AnimatedCopy>
            </a>
            <br />
            <a
              className="inline-block py-2 font-data text-[clamp(17px,1.6vw,21px)] leading-[1.2] font-normal text-ink hover:text-link max-phone:text-[16px]"
              href={`tel:${businessDetails.secondaryPhone}`}
              data-analytics-event="contact_phone_click"
            >
              <AnimatedCopy>+880 1713080002</AnimatedCopy>
            </a>
            <dl className="mt-8 grid gap-7 max-phone:mt-6 max-phone:gap-6">
              <div className={officeRow}>
                <dt className="font-data text-[14px] leading-[1.36] font-normal text-muted max-phone:text-[13px]">
                  <AnimatedCopy>Head office</AnimatedCopy>
                </dt>
                <dd className="min-w-0 font-data text-[17.6px] leading-[1.4] font-normal max-phone:text-[15.4px]">
                  <address>
                    <AnimatedCopy>
                      Felix Controls Limited, 113/B Love Rd
                      <br />
                      Dhaka 1208, Bangladesh
                    </AnimatedCopy>
                  </address>
                  <a
                    className="mt-2 inline-flex min-h-11 items-center font-contact-ui text-[15px] leading-[1.2] font-normal max-phone:text-[14px]"
                    href="https://www.google.com/maps/place/Felix+Controls+Limited/@23.762907,90.3990432,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b9e5fe43f859:0xb21cdc5473de979!8m2!3d23.7629021!4d90.4016235!16s%2Fg%2F11h914t338?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <AnimatedCopy>View Location</AnimatedCopy>
                  </a>
                </dd>
              </div>
              <div className={officeRow}>
                <dt className="font-data text-[14px] leading-[1.36] font-normal text-muted max-phone:text-[13px]">
                  <AnimatedCopy>Office numbers</AnimatedCopy>
                </dt>
                <dd className="flex min-w-0 flex-col items-start font-data text-[17.6px] leading-[1.4] font-normal max-phone:text-[15.4px]">
                  <a
                    className={phoneLink}
                    href="tel:+8802222240072"
                    data-analytics-event="contact_phone_click"
                  >
                    <AnimatedCopy>+880 2 222240072</AnimatedCopy>
                  </a>
                  <a
                    className={phoneLink}
                    href="tel:+8809678777874"
                    data-analytics-event="contact_phone_click"
                  >
                    <AnimatedCopy>+880 9678777874</AnimatedCopy>
                  </a>
                  <a
                    className={phoneLink}
                    href="tel:+8802222240073"
                    data-analytics-event="contact_phone_click"
                  >
                    <AnimatedCopy>+880 2 222240073</AnimatedCopy>
                  </a>
                </dd>
              </div>
              <div className={officeRow}>
                <dt className="font-data text-[14px] leading-[1.36] font-normal text-muted max-phone:text-[13px]">
                  <AnimatedCopy>Office hours</AnimatedCopy>
                </dt>
                <dd className="min-w-0 font-data text-[17.6px] leading-[1.4] font-normal max-phone:text-[15.4px]">
                  <AnimatedCopy>{businessDetails.hoursText}</AnimatedCopy>
                </dd>
              </div>
              <div className={officeRow}>
                <dt className="font-data text-[14px] leading-[1.36] font-normal text-muted max-phone:text-[13px]">
                  <AnimatedCopy>Service</AnimatedCopy>
                </dt>
                <dd className="min-w-0 font-data text-[17.6px] leading-[1.4] font-normal max-phone:text-[15.4px]">
                  <AnimatedCopy>24/7 service support arrangement</AnimatedCopy>
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <div className="min-w-0 bg-paper pt-[var(--contact-top-space)] pr-gutter pb-14 pl-[var(--contact-seam-space)] font-contact-ui text-ink [color-scheme:dark] max-desktop:px-gutter max-desktop:pb-[var(--contact-top-space)]">
          <Suspense
            fallback={
              <div role="status">
                <h2 className={formHeading}>How can we help?</h2>
                <p className="m-0 max-w-[52ch] text-[16.5px] leading-[19px] phone:text-[15.4px]">
                  Loading the contact form…
                </p>
              </div>
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </PageCanvas>
  );
}
