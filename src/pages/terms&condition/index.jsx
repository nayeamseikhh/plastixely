import React from "react";

const TermsAndCondition = () => {
  return (
    <main className="font-poppins w-full bg-white px-4 py-6 text-black sm:px-6 md:px-8 md:py-8">
      {/* Centered Content Container */}
      <article className="font-poppins mx-auto w-full max-w-275 text-[17px] font-normal leading-[1.6] sm:text-[18px]">
        {/* Page Title */}
        <h1 className="font-poppins mb-7 text-start text-[22px] font-bold leading-tight sm:text-[24px] md:text-[26px]">
          Terms &amp; Conditions
        </h1>

        {/* 1. About Us */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            1. About Us
          </h2>

          <p className="font-poppins my-3 text-justify text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            These Terms &amp; Conditions apply to all purchases made through{" "}
            <a
              href="https://www.plastixely.com"
              target="_blank"
              rel="noreferrer"
              className="font-poppins break-words font-bold text-blue01 underline underline-offset-2"
            >
              https://www.plastixely.com
            </a>{" "}
            or directly from us, operated by{" "}
            <strong className="font-poppins font-bold italic">
              FD Plastix, Toolz &amp; Sparez Ltd
            </strong>
            , registered in England and Wales under Company Registration
            Number <strong className="font-poppins font-bold">17190057</strong>{" "}
            and UK EORI Number{" "}
            <strong className="font-poppins font-bold">
              GB048164708000
            </strong>
            , with our registered office and dispatch facility located at{" "}
            <strong className="font-poppins font-bold">
              The Storage Team of A.R.T. Centre, Tan House Lane, Widnes,
              WA8 0RR, United Kingdom
            </strong>
            . For any inquiries, please contact us at{" "}
            <a
              href="mailto:info@plastixely.com"
              className="font-poppins break-words font-bold italic text-blue01 underline underline-offset-2"
            >
              info@plastixely.com
            </a>.
          </p>
        </section>

        {/* 2. Orders & Contract Formation */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            2. Orders &amp; Contract Formation
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              All orders placed through our website or via direct inquiry
              constitute an offer to purchase goods subject to these Terms
              &amp; Conditions.
            </li>

            <li className="font-poppins text-justify">
              Upon placing an online order, you will receive an automated
              acknowledgment email. A legally binding contract is formed only
              when we dispatch your items and send a dispatch confirmation
              email (or confirm cleared funds for direct bank transfer orders).
            </li>

            <li className="font-poppins text-justify">
              We reserve the right to decline or cancel an order prior to
              dispatch due to stock unavailability, pricing errors, or payment
              authorization issues. In such cases, any payment taken will be
              refunded in full.
            </li>
          </ul>
        </section>

        {/* 3. Product Information & Compatibility */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            3. Product Information &amp; Compatibility
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              We supply a wide range of products, spare parts, tools and
              accessories, in new, open-box, or refurbished condition as
              clearly stated on each listing.
            </li>

            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold">
                Buyer Responsibility:
              </strong>{" "}
              Customers are responsible for verifying part numbers, vehicle
              compatibility, voltage ratings, and technical specifications
              before ordering. If you are unsure whether a part fits your
              vehicle or equipment, please contact{" "}
              <a
                href="mailto:info@plastixely.com"
                className="font-poppins break-words font-bold italic text-blue01 underline underline-offset-2"
              >
                info@plastixely.com
              </a>{" "}
              prior to purchase.
            </li>

            <li className="font-poppins text-justify">
              Images on our website are for illustrative purposes; packaging
              or minor cosmetic details may vary slightly from manufacturer
              updates.
            </li>
          </ul>
        </section>

        {/* 4. Pricing & Payment */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            4. Pricing &amp; Payment
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              All prices on{" "}
              <strong className="font-poppins font-bold italic">
                www.plastixely.com
              </strong>{" "}
              are displayed in{" "}
              <strong className="font-poppins font-bold">GBP (£)</strong>,{" "}
              <strong className="font-poppins font-bold">EUR (€)</strong>, or{" "}
              <strong className="font-poppins font-bold">USD ($)</strong>{" "}
              depending on your selected currency settings, and include UK VAT
              where applicable, unless stated otherwise.{" "}
              <strong className="font-poppins font-bold">
                We also accept payments in other major currencies via direct
                bank transfer upon request
              </strong>
              ; please contact our team at{" "}
              <a
                href="mailto:info@plastixely.com"
                className="font-poppins break-words font-bold italic text-blue01 underline underline-offset-2"
              >
                info@plastixely.com
              </a>{" "}
              for further details and invoice arrangements.{" "}
              <strong className="font-poppins font-bold">
                For international transactions, your bank or payment provider
                may apply standard currency conversion rates and fees.
              </strong>
            </li>

            <li className="font-poppins text-justify">
              Delivery charges are calculated at checkout (or quoted on your
              invoice) based on item weight, dimensions, and destination.
            </li>

            <li className="font-poppins text-justify">
              Full payment is required prior to dispatch via our accepted
              online checkout payment providers or by direct bank transfer
              (BACS / Faster Payments) for invoiced orders.
            </li>
          </ul>
        </section>

        {/* 5. Delivery & International Customs */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            5. Delivery &amp; International Customs
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              Orders are dispatched from our facility in Widnes, UK (UK EORI:{" "}
              <strong className="font-poppins font-bold">
                GB048164708000
              </strong>
              ). Estimated delivery timeframes are provided at checkout and
              are not guaranteed against courier delays.
            </li>

            <li className="font-poppins text-justify">
              Risk of loss or damage passes to you upon delivery to your
              specified address.
            </li>

            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold">
                EU &amp; International Orders:
              </strong>{" "}
              Customers ordering from outside the UK are responsible for any
              local import duties, customs clearance fees, and destination
              VAT/taxes levied by their country's customs authorities.
            </li>
          </ul>
        </section>

        {/* 6. Cancellations & Returns */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            6. Cancellations &amp; Returns
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold">
                UK &amp; EU Statutory Cooling-Off Period:
              </strong>{" "}
              Under the Consumer Contracts Regulations, retail consumers in
              the UK and EU have the right to cancel an order within{" "}
              <strong className="font-poppins font-bold">14 days</strong> of
              receiving the goods without giving a reason.
            </li>

            <li className="font-poppins text-justify">
              Returned items must be unused, uninstalled, undamaged, and in
              their original packaging with all accessories and manuals
              included.
            </li>

            <li className="font-poppins text-justify">
              Unless an item is faulty or misdescribed, the buyer is
              responsible for return postage costs.
            </li>

            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold">Exceptions:</strong>{" "}
              Custom-ordered items, opened electrical/electronic components
              that have been fitted or powered on, and hygiene-sealed items
              cannot be returned unless defective.
            </li>
          </ul>
        </section>

        {/* 7. Warranty */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            7. Warranty
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              Warranty coverage varies by item, brand, and condition. Specific
              terms are outlined in each product description and governed by
              our <strong className="font-poppins font-bold">Warranty</strong>{" "}
              page.
            </li>

            <li className="font-poppins text-justify">
              These terms do not affect your mandatory statutory rights under
              applicable UK, EU, or local consumer protection laws.
            </li>
          </ul>
        </section>

        {/* 8. Limitation of Liability */}
        <section className="mb-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            8. Limitation of Liability
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              <strong className="font-poppins font-bold italic">
                FD Plastix, Toolz &amp; Sparez Ltd
              </strong>{" "}
              shall not be liable for any indirect or consequential losses,
              including labour costs, garage installation fees, vehicle
              recovery, or loss of earnings resulting from the fitting, use,
              or failure of any supplied part or tool.
            </li>

            <li className="font-poppins text-justify">
              Products must be installed and operated in accordance with
              manufacturer instructions and applicable safety standards.
            </li>

            <li className="font-poppins text-justify">
              Nothing in these terms limits or excludes our liability for
              death or personal injury caused by our negligence, fraud, or any
              liability that cannot be excluded under English law.
            </li>
          </ul>
        </section>

        {/* 9. Governing Law */}
        <section className="mt-9">
          <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            9. Governing Law
          </h2>

          <ul className="font-poppins list-disc list-outside space-y-5 pl-6 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            <li className="font-poppins text-justify">
              These Terms &amp; Conditions and any dispute arising from your
              purchase are governed by the laws of{" "}
              <strong className="font-poppins font-bold">
                England and Wales
              </strong>
              , and subject to the non-exclusive jurisdiction of the courts of
              England and Wales.
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
};

export default TermsAndCondition;