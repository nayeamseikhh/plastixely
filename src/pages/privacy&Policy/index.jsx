
import React from "react";

// Website Link
const SiteLink = () => (
  <a
    href="https://www.plastixely.com"
    className="font-poppins break-words font-bold text-blue01 underline underline-offset-2"
    target="_blank"
    rel="noreferrer"
  >
    https://www.plastixely.com
  </a>
);

// Email Link
const Mail = () => (
  <a
    href="mailto:info@plastixely.com"
    className="font-poppins break-words font-bold italic text-blue01 underline underline-offset-2"
  >
    info@plastixely.com
  </a>
);

// Numbered Section Heading
const Heading = ({ n, children }) => (
  <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
    {n}. {children}
  </h2>
);

// Paragraph
const Para = ({ children }) => (
  <p className="font-poppins my-3 text-justify text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
    {children}
  </p>
);

// Bullet Item
const Bullet = ({
  label,
  children,
  className = "text-justify",
}) => (
  <li className={`font-poppins ${className}`}>
    {label && <strong className="font-poppins font-bold">{label}</strong>}{" "}
    {children}
  </li>
);

// Bullet List
const List = ({ children }) => (
  <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
    {children}
  </ul>
);

const PrivacyPolicy = () => {
  return (
    <main className="font-poppins w-full bg-white px-4 py-6 text-black sm:px-6 md:px-8 md:py-8">

      {/* Centered Content Container */}
      <article className="font-poppins mx-auto w-full max-w-275 text-[17px] font-normal leading-[1.6] sm:text-[18px]">

        {/* Page Title */}
        <h1 className="font-poppins mb-7 text-start text-[22px] font-bold leading-tight sm:text-[24px] md:text-[26px]">
          Privacy Policy
        </h1>

        {/* Last Updated */}
        <p className="font-poppins mb-5 text-start text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
          <strong className="font-poppins font-bold">
            Last Updated:
          </strong>{" "}
          December 2026
        </p>

        {/* Introduction */}
        <Para>
          <strong className="font-poppins font-bold italic">
            FD Plastix, Toolz &amp; Sparez Ltd
          </strong>{" "}
          (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to
          protecting and respecting your privacy. This Privacy Policy explains
          how we collect, use, store, and protect your personal data when you
          visit or make a purchase from <SiteLink /> or directly from us via
          bank transfer, in accordance with the{" "}
          <strong className="font-poppins font-bold">
            UK General Data Protection Regulation (UK GDPR)
          </strong>{" "}
          and the{" "}
          <strong className="font-poppins font-bold">
            Data Protection Act 2018
          </strong>.
        </Para>

        {/* 1. Data Controller Information */}
        <section className="mb-9">
          <Heading n={1}>Data Controller Information</Heading>

          <Para>
            For the purposes of data protection law, the Data Controller is:
          </Para>

          <List>
            <Bullet label="Company Name:">
              FD Plastix, Toolz &amp; Sparez Ltd
            </Bullet>

            <Bullet label="Company Registration Number (CRN):">
              17190057
            </Bullet>

            <Bullet label="EORI Number:">
              GB048164708000
            </Bullet>

            <Bullet label="Registered Address:">
              The Storage Team of A.R.T. Centre, Tan House Lane, Widnes,
              WA8 0RR, United Kingdom
            </Bullet>

            <Bullet label="Website:">
              <SiteLink />
            </Bullet>

            <Bullet label="Contact Email:">
              <Mail />
            </Bullet>
          </List>
        </section>

        {/* 2. Information We Collect */}
        <section className="mb-9">
          <Heading n={2}>Information We Collect</Heading>

          <Para>
            We collect and process only the personal data necessary to fulfill
            your orders, provide customer support, and improve our website:
          </Para>

          <List>
            <Bullet label="Identity &amp; Contact Data:">
              Your full name, billing address, delivery address, email address,
              and telephone number.
            </Bullet>

            <Bullet label="Order &amp; Transaction Data:">
              Details of the automotive parts, motorcycle accessories, or tools
              you purchase, order history, warranty claims, and return records.
            </Bullet>

            <Bullet label="Payment Data:">
              Online card and wallet payments are processed securely by
              encrypted third-party payment providers; we never store or access
              your full card details. For direct bank transfers, we process
              only the payer name, payment reference, and transaction amount
              shown on our bank statement to verify payment and maintain
              accounting records.
            </Bullet>

            <Bullet label="Technical &amp; Usage Data:">
              Your IP address, browser type, device information, time zone
              setting, and browsing behavior collected via essential cookies
              and analytics tools.
            </Bullet>

            {/* Communications Data - Fixed Alignment */}
            <Bullet
              label="Communications Data:"
              className="text-left"
            >
              Records of emails, vehicle compatibility inquiries, or support
              messages sent to <Mail />.
            </Bullet>
          </List>
        </section>

        {/* 3. How & Why We Use Your Data */}
        <section className="mb-9">
          <Heading n={3}>
            How &amp; Why We Use Your Data (Lawful Basis)
          </Heading>

          <Para>
            Under UK GDPR, we rely on the following lawful bases to process
            your information:
          </Para>

          <List>
            <Bullet label="Performance of a Contract:">
              To process your payment, pack and dispatch your order from our
              Widnes facility, send tracking updates, and handle warranty or
              return requests.
            </Bullet>

            <Bullet label="Legal Obligation:">
              To maintain accurate financial, tax, and VAT records required by
              HM Revenue &amp; Customs (HMRC) and comply with UK consumer
              protection laws.
            </Bullet>

            <Bullet label="Legitimate Interests:">
              To prevent fraud, secure our website, respond to pre-sale product
              inquiries, and improve our product range and customer experience.
            </Bullet>

            <Bullet label="Consent:">
              To send optional promotional emails or newsletters (only where
              you have actively opted in, with the option to unsubscribe at
              any time).
            </Bullet>
          </List>
        </section>

        {/* 4. Sharing Your Personal Data */}
        <section className="mb-9">
          <Heading n={4}>Sharing Your Personal Data</Heading>

          <Para>
            We never sell, rent, or trade your personal information to third
            parties. We share your data only with trusted service providers
            strictly necessary to operate our business:
          </Para>

          <List>
            <Bullet label="Couriers &amp; Postal Services:">
              Such as Royal Mail, DPD, Evri, DHL, or FedEx to deliver your
              parcels and clear international customs where applicable.
            </Bullet>

            <Bullet label="Payment Processors:">
              To securely authorize and process checkout transactions.
            </Bullet>

            <Bullet label="E-Commerce &amp; IT Providers:">
              Website hosting, inventory management, and security providers
              who maintain our online store.
            </Bullet>

            <Bullet label="Regulatory &amp; Legal Authorities:">
              HMRC, customs authorities, or law enforcement agencies when
              legally required.
            </Bullet>
          </List>
        </section>

        {/* 5. International Data Transfers */}
        <section className="mb-9">
          <Heading n={5}>International Data Transfers</Heading>

          <Para>
            Where our trusted technology or payment partners store or process
            data outside the UK or European Economic Area (EEA), we ensure your
            data receives equivalent protection through UK-approved
            International Data Transfer Agreements (IDTAs) or adequacy
            regulations.
          </Para>
        </section>

        {/* 6. Data Retention */}
        <section className="mb-9">
          <Heading n={6}>Data Retention</Heading>

          <Para>
            We retain your personal data only for as long as necessary to
            fulfill the purposes for which it was collected:
          </Para>

          <List>
            <Bullet label="Order &amp; Tax Records:">
              Retained for <strong className="font-poppins font-bold">6 years</strong>{" "}
              following the end of the financial year to comply with UK tax
              and accounting legislation.
            </Bullet>

            <Bullet label="Warranty &amp; Support Records:">
              Retained for the duration of your applicable warranty period
              plus a reasonable timeframe to resolve any follow-up claims.
            </Bullet>
          </List>
        </section>

        {/* 7. Cookies */}
        <section className="mb-9">
          <Heading n={7}>Cookies</Heading>

          <Para>
            Our website uses essential cookies to keep your shopping basket
            active, process checkout securely, and remember your preferences.
            Where analytics or marketing cookies are used, you can manage or
            withdraw your consent at any time through our website cookie
            banner or your browser settings.
          </Para>
        </section>

        {/* 8. Your Data Protection Rights */}
        <section className="mb-9">
          <Heading n={8}>Your Data Protection Rights</Heading>

          <Para>
            Under UK data protection law, you have the right to:
          </Para>

          <List>
            <Bullet label="Access">
              a copy of the personal data we hold about you.
            </Bullet>

            <Bullet label="Rectify">
              inaccurate or incomplete personal information.
            </Bullet>

            <Bullet label="Erase">
              your personal data where there is no overriding legal reason
              for us to retain it.
            </Bullet>

            <Bullet label="Restrict or Object">
              to how we process your data in certain circumstances.
            </Bullet>

            <Bullet label="Withdraw Consent">
              at any time where processing relies on your consent (such as
              marketing emails).
            </Bullet>
          </List>

          <Para>
            To exercise any of these rights, please email us at <Mail />.
            We will respond within one calendar month.
          </Para>
        </section>

        {/* 9. Complaints */}
        <section className="mt-9">
          <Heading n={9}>Complaints</Heading>

          <Para>
            If you have any concerns about how we handle your data, please
            contact us first at <Mail /> so we can resolve the issue. You also
            have the right to lodge a complaint with the UK supervisory
            authority, the Information Commissioner&apos;s Office (ICO), at{" "}
            <a
              href="https://ico.org.uk"
              className="font-poppins break-words font-bold text-blue01 underline underline-offset-2"
              target="_blank"
              rel="noreferrer"
            >
              ico.org.uk
            </a>.
          </Para>
        </section>

      </article>
    </main>
  );
};

export default PrivacyPolicy;
