
import React from "react";

const CancellationPolicy = () => {
  // Email Link
  const Email = () => (
    <a
      href="mailto:info@plastixely.com"
      className="font-poppins break-words font-bold italic text-blue01 underline underline-offset-2"
    >
      info@plastixely.com
    </a>
  );

  // Section Heading
  const Heading = ({ children }) => (
    <h2 className="font-poppins mb-6 mt-8 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
      {children}
    </h2>
  );

  // Bullet Point
  const Bullet = ({ label, children }) => (
    <li className="font-poppins text-justify">
      {label && (
        <strong className="font-poppins font-bold">{label}</strong>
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

  return (
    <main className="font-poppins w-full bg-white px-4 py-6 text-black sm:px-6 md:px-8 md:py-8">
      {/* Centered Content Container */}
      <article className="font-poppins mx-auto w-full max-w-275 text-[17px] font-normal leading-[1.6] sm:text-[18px]">

        {/* Page Title */}
        <h1 className="font-poppins mb-7 text-start text-[22px] font-bold leading-tight sm:text-[24px] md:text-[26px]">
          Cancellation Policy
        </h1>

        {/* Introduction */}
        <p className="font-poppins my-3 text-justify text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
          At{" "}
          <strong className="font-poppins font-bold italic">
            FD Plastix, Toolz &amp; Sparez Ltd
          </strong>
          , we aim to process and dispatch orders quickly from our facility
          in{" "}
          <strong className="font-poppins font-bold">
            Widnes, Cheshire
          </strong>
          . Because of our fast turnaround times, please review the
          cancellation rules below depending on the status of your order.
        </p>

        {/* 1. Cancelling Before Dispatch */}
        <section className="mb-9">
          <Heading>1. Cancelling Before Dispatch</Heading>

          <List>
            <Bullet label="How to Cancel:">
              If you wish to cancel an order before it has been dispatched,
              please email us immediately at <Email /> with your{" "}
              <strong className="font-poppins font-bold">
                order number
              </strong>{" "}
              and the subject line{" "}
              <strong className="font-poppins font-bold">
                "URGENT: Order Cancellation"
              </strong>
              .
            </Bullet>

            <Bullet label="Processing Window:">
              If your cancellation request reaches our team before your parcel
              has been packed and handed over to our courier, we will cancel
              the order immediately and issue a{" "}
              <strong className="font-poppins font-bold">
                full refund
              </strong>{" "}
              to your original payment method.
            </Bullet>

            <Bullet label="Orders Already Dispatched:">
              Once an order has been dispatched from our{" "}
              <strong className="font-poppins font-bold">
                Widnes facility
              </strong>
              , it can no longer be cancelled prior to delivery. In this case,
              please wait for the parcel to arrive and follow our{" "}
              <a
                href="/returns-and-refunds"
                className="font-poppins font-bold italic text-blue01 underline underline-offset-2"
              >
                Returns &amp; Refunds
              </a>{" "}
              page. (Please do not refuse delivery at the door without
              contacting us first, as courier return-to-sender fees may be
              deducted from your refund).
            </Bullet>
          </List>
        </section>

        {/* 2. Statutory Cooling-Off Period */}
        <section className="mb-9">
          <Heading>
            2. Statutory Cooling-Off Period (UK &amp; EU Customers)
          </Heading>

          <List>
            <Bullet>
              Under the{" "}
              <strong className="font-poppins font-bold">
                Consumer Contracts (Information, Cancellation and Additional
                Charges) Regulations 2013
              </strong>
              , retail consumers in the UK and EU have a statutory right to
              cancel an order for any reason within{" "}
              <strong className="font-poppins font-bold">
                14 calendar days
              </strong>{" "}
              starting from the day after you (or your nominated recipient)
              receive the goods.
            </Bullet>

            <Bullet>
              To exercise your statutory right to cancel after delivery, you
              must notify us clearly in writing by emailing <Email /> within
              that 14-day period.
            </Bullet>

            <Bullet>
              Once you have notified us of your cancellation, you must return
              the goods within{" "}
              <strong className="font-poppins font-bold">14 days</strong>{" "}
              of your cancellation notice to our{" "}
              <strong className="font-poppins font-bold">
                Widnes facility
              </strong>{" "}
              at:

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
            </Bullet>
          </List>
        </section>

        {/* 3. Condition of Cancelled Goods & Return Costs */}
        <section className="mb-9">
          <Heading>
            3. Condition of Cancelled Goods &amp; Return Costs
          </Heading>

          <List>
            <Bullet label="Condition:">
              Returned items must be unused, uninstalled, unpowered, and in
              their original, undamaged retail packaging with all manuals,
              fittings, and security seals intact. We reserve the right to
              make a deduction from your refund if the value of the goods is
              diminished due to handling beyond what is necessary to inspect
              the item.
            </Bullet>

            <Bullet label="Return Postage:">
              Unless the item is faulty or misdescribed, you are responsible
              for the cost of returning cancelled items to us. We recommend
              using a tracked and insured delivery service.
            </Bullet>
          </List>
        </section>

        {/* 4. Exceptions to the Right to Cancel */}
        <section className="mb-9">
          <Heading>4. Exceptions to the Right to Cancel</Heading>

          <p className="font-poppins my-3 text-justify text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            In accordance with UK consumer law, the right to cancel does not
            apply to:
          </p>

          <List>
            <Bullet label="Custom or Special-Order Items:">
              Products, spare parts, tools, or accessories specially ordered,
              modified, or sourced to your exact specifications.
            </Bullet>

            <Bullet label="Unsealed Electronic &amp; Fitted Parts:">
              Electrical or electronic components (such as sensors, relays,
              or control modules) where the manufacturer's anti-static bag
              or security seal has been broken, or any part that has been
              installed or used with fluids or fuels.
            </Bullet>

            <Bullet label="Trade / B2B Orders:">
              Purchases made in the course of a business, trade, or commercial
              enterprise are excluded from consumer cooling-off rights.
            </Bullet>
          </List>
        </section>

        {/* 5. Refunds for Cancelled Orders */}
        <section className="mb-9">
          <Heading>5. Refunds for Cancelled Orders</Heading>

          <List>
            <Bullet label="Pre-Dispatch Cancellations:">
              Refunded in full within{" "}
              <strong className="font-poppins font-bold">
                2–3 business days
              </strong>{" "}
              of confirmation.
            </Bullet>

            <Bullet label="Post-Delivery Cancellations:">
              Once the returned items arrive back at our{" "}
              <strong className="font-poppins font-bold">
                Widnes facility
              </strong>{" "}
              and pass inspection, your refund (including standard outbound
              delivery cost, where required by UK/EU law) will be processed
              within{" "}
              <strong className="font-poppins font-bold">
                3–5 business days
              </strong>{" "}
              to your original payment method. Upgraded or express shipping
              charges are non-refundable.
            </Bullet>
          </List>
        </section>

      </article>
    </main>
  );
};

export default CancellationPolicy;
