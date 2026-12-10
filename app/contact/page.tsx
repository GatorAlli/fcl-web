import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { Suspense } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import { DisplayText } from "@/components/site/display-text";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { businessDetails } from "@/lib/business-details";
export const metadata = sitePageMetadata(
  "/contact",
  pageCopy.contact.title,
  pageCopy.contact.description,
);
export default function Contact() {
  return (
    <PageCanvas id="main" className="contact-page">
      <div className="contact-continuous-layout">
        <section
          className="contact-dark-column"
          aria-labelledby="contact-heading"
        >
          <header className="contact-masthead">
            <h1 id="contact-heading">
              <DisplayText text="Let's talk" />
              <br />
              <DisplayText text="engineering" />
            </h1>
            <p>
              <AnimatedCopy>
                Tell us about your building, your systems and what needs to work
                better.
              </AnimatedCopy>
            </p>
          </header>
          <div className="contact-direct">
            <p className="contact-channel-label">
              <AnimatedCopy>Start a conversation</AnimatedCopy>
            </p>
            <a
              className="contact-email"
              href="mailto:info@felixbd.com"
              data-analytics-event="contact_email_click"
            >
              <AnimatedCopy>info@felixbd.com</AnimatedCopy>
            </a>
            <a
              className="contact-phone"
              href="tel:+8801713080002"
              data-analytics-event="contact_phone_click"
            >
              <AnimatedCopy>+880 1713080002</AnimatedCopy>
            </a>
            <dl className="contact-office-data">
              <div>
                <dt>
                  <AnimatedCopy>Head office</AnimatedCopy>
                </dt>
                <dd>
                  <address>
                    <AnimatedCopy>
                      Felix Controls Limited, 113/B Love Rd
                      <br />
                      Dhaka 1212, Bangladesh
                    </AnimatedCopy>
                  </address>
                  <a
                    className="contact-map-link"
                    href="https://www.google.com/maps/place/Felix+Controls+Limited/@23.762907,90.3990432,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b9e5fe43f859:0xb21cdc5473de979!8m2!3d23.7629021!4d90.4016235!16s%2Fg%2F11h914t338?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <AnimatedCopy>View Location</AnimatedCopy>
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <AnimatedCopy>Office numbers</AnimatedCopy>
                </dt>
                <dd className="contact-office-phones">
                  <a
                    href="tel:+8802222240072"
                    data-analytics-event="contact_phone_click"
                  >
                    <AnimatedCopy>+880 2 222240072</AnimatedCopy>
                  </a>
                  <a
                    href="tel:+8809678777874"
                    data-analytics-event="contact_phone_click"
                  >
                    <AnimatedCopy>+880 9678777874</AnimatedCopy>
                  </a>
                  <a
                    href="tel:+8802222240073"
                    data-analytics-event="contact_phone_click"
                  >
                    <AnimatedCopy>+880 2 222240073</AnimatedCopy>
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <AnimatedCopy>Office hours</AnimatedCopy>
                </dt>
                <dd>
                  <AnimatedCopy>{businessDetails.hoursText}</AnimatedCopy>
                </dd>
              </div>
              <div>
                <dt>
                  <AnimatedCopy>Service</AnimatedCopy>
                </dt>
                <dd>
                  <AnimatedCopy>24/7 service support arrangement</AnimatedCopy>
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <div className="contact-form-surface">
          <Suspense
            fallback={
              <div className="contact-form-loading" role="status">
                <h2>Project Enquiry</h2>
                <p>Loading enquiry form…</p>
              </div>
            }
          >
            <EnquiryForm />
          </Suspense>
        </div>
      </div>
    </PageCanvas>
  );
}
