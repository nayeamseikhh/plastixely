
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
    {label && (
      <strong className="font-poppins font-bold">
        {label}
      </strong>
    )}{" "}
    {children}
  </li>
);

// Bullet List
const List = ({ children }) => (
  <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
    {children}
  </ul>
);

// Numbered Return Steps
const Steps = ({ children }) => (
  <ol className="font-poppins list-decimal list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
    {children}
  </ol>
);

const ReturnAndRefunds = () => {
  return (
    <main className="font-poppins w-full bg-white px-4 py-6 text-black sm:px-6 md:px-8 md:py-8">

      {/* Centered Content Container */}
      <article className="font-poppins mx-auto w-full max-w-275 text-[17px] font-normal leading-[1.6] sm:text-[18px]">

        {/* Page Title */}
        <h1 className="font-poppins mb-7 text-start text-[22px] font-bold leading-tight sm:text-[24px] md:text-[26px]">
          Returns &amp; Refunds
        </h1>

        {/* Introduction */}
        <Para>
          At{" "}
          <strong className="font-poppins font-bold italic">
            FD Plastix, Toolz &amp; Sparez Ltd
          </strong>
          , we want you to be fully satisfied with your purchase from{" "}
          <strong className="font-poppins font-bold">
            <SiteLink />
          </strong>{" "}
          or directly from us. If you need to return an item, please review
          the terms below to ensure a smooth process.
        </Para>

        {/* 1. Change-of-Mind Returns */}
        <section className="mb-9">

          <Heading n={1}>
            Change-of-Mind Returns (Unwanted Items)
          </Heading>

          <List>

            <Bullet label="Return Window:">
              Under UK and EU consumer regulations, retail customers may
              cancel and return unwanted items within{" "}
              <strong className="font-poppins font-bold">
                14 days
              </strong>{" "}
              of receiving their order.
            </Bullet>

            <Bullet label="Condition Requirements:">
              Returned items must be unused, uninstalled, unpowered, and in
              their original, undamaged packaging with all tags, manuals,
              accessories, and security seals intact.
            </Bullet>

            <Bullet label="Return Shipping Costs:">
              For change-of-mind returns or incorrectly ordered parts, the
              buyer is responsible for return postage costs. We strongly
              recommend using a tracked and insured courier service, as we
              cannot accept responsibility for parcels lost or damaged in
              transit.
            </Bullet>

            <Bullet label="Deductions for Handling:">
              If an item or its retail packaging is returned damaged, marked,
              missing parts, or showing signs of installation/use beyond what
              is necessary to inspect the goods, we reserve the right to make
              a reasonable deduction from your refund to reflect the loss in
              value.
            </Bullet>

          </List>
        </section>

        {/* 2. Non-Returnable Items */}
        <section className="mb-9">

          <Heading n={2}>
            Non-Returnable Items
          </Heading>

          <Para>
            Unless faulty or misdescribed, we cannot accept returns for:
          </Para>

          <List>

            <Bullet>
              Electrical or electronic components (such as sensors, relays,
              control modules, or ignition modules) once the manufacturer's
              anti-static bag or security seal has been opened or the part
              has been fitted.
            </Bullet>

            <Bullet>
              Items that have been installed, mounted, modified, or used
              with fluids, oils, or fuels.
            </Bullet>

            <Bullet>
              Special-order or custom-sourced parts requested specifically
              for your vehicle or machinery.
            </Bullet>

          </List>
        </section>

        {/* 3. Faulty, Damaged, or Incorrect Items */}
        <section className="mb-9">

          <Heading n={3}>
            Faulty, Damaged, or Incorrect Items
          </Heading>

          <List>

            <Bullet label="Transit Damage or Wrong Item:">
              Please inspect your delivery upon arrival. If your order
              arrives damaged in transit or you receive the wrong item,
              notify us at <Mail /> within{" "}
              <strong className="font-poppins font-bold">
                48 hours
              </strong>{" "}
              of delivery with your order number and clear photos of the
              item and outer packaging.
            </Bullet>

            <Bullet label="Faulty Goods:">
              If a product develops a manufacturing defect, please contact
              us at <Mail /> with your order number, a description of the
              fault, and supporting photos or video. Where an item is
              confirmed faulty or misdescribed,{" "}
              <strong className="font-poppins font-bold italic">
                FD Plastix, Toolz &amp; Sparez Ltd
              </strong>{" "}
              will cover reasonable return shipping costs and provide a
              replacement, repair, or full refund in accordance with your
              statutory consumer rights and our{" "}
              <strong className="font-poppins font-bold underline underline-offset-2">
                Warranty
              </strong>{" "}
              page.
            </Bullet>

          </List>
        </section>

        {/* 4. How to Return an Item */}
        <section className="mb-9">

          <Heading n={4}>
            How to Return an Item
          </Heading>

          <Steps>

            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold">
                Request Authorization:
              </strong>{" "}
              Email <Mail /> with your order number and reason for return
              before sending any item back. Do not return goods without
              prior authorization, as this may delay processing.
            </li>

            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold">
                Pack Securely:
              </strong>{" "}
              Place the item inside a protective outer shipping box (do
              not attach shipping labels directly to manufacturer retail
              boxes) and include your order number inside the parcel.
            </li>

            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold">
                Dispatch:
              </strong>{" "}
              Send your authorized return parcel to:

              <div className="font-poppins mt-3 leading-[1.8]">
                <strong className="font-poppins font-bold italic">
                  FD Plastix, Toolz &amp; Sparez Ltd
                </strong>
                <br />
                The Storage Team of A.R.T. Centre,
                <br />
                Tan House Lane,
                <br />
                Widnes, WA8 0RR,
                <br />
                United Kingdom
              </div>
            </li>

          </Steps>
        </section>

        {/* 5. Refunds & Processing Times */}
        <section className="mt-9">

          <Heading n={5}>
            Refunds &amp; Processing Times
          </Heading>

          <List>

            <Bullet>
              Once your return arrives at our Widnes facility, our team
              will inspect the item within{" "}
              <strong className="font-poppins font-bold">
                1–2 business days
              </strong>.
            </Bullet>

            <Bullet>
              Approved refunds are issued back to your original payment
              method within{" "}
              <strong className="font-poppins font-bold">
                3–5 business days
              </strong>{" "}
              of inspection (please allow extra time for your bank or
              card issuer to reflect the funds).
            </Bullet>

            <Bullet>
              Original express or upgraded shipping fees are non-refundable
              unless the return is due to our error or a confirmed product
              fault.
            </Bullet>

            <Bullet label="International Returns:">
              For orders returned from outside the UK, please clearly mark
              the customs declaration as{" "}
              <strong className="font-poppins font-bold italic">
                &quot;Returned Goods – UK Origin&quot;
              </strong>{" "}
              to avoid import duty delays. Any customs duties or taxes paid
              to local authorities upon initial delivery are non-refundable
              by us and must be reclaimed directly from your local customs
              office.
            </Bullet>

          </List>
        </section>

      </article>
    </main>
  );
};

export default ReturnAndRefunds;
