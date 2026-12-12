
const DeliveryInformation = () => {
  return (
    <main className="box-border w-full max-w-full overflow-x-hidden bg-white py-6 text-black">

      {/* GREEN BORDER AREA - 84% WIDTH */}
      <article className="mx-auto box-border w-[84%] min-w-0 max-w-none break-words font-poppins text-[17px] font-normal leading-[1.7] sm:text-[18px] md:text-[19px]">

        {/* Page Title */}
        <h1 className="mb-5 text-left text-[22px] font-bold leading-tight sm:text-[25px] md:text-[28px]">
          UK & International Delivery Information
        </h1>

        {/* Introduction */}
        <p className="mb-6 w-full break-words text-justify">
          At{" "}
          <strong className="font-bold italic">
            FD Plastix, Toolz & Sparez Ltd
          </strong>
          , we aim to dispatch all orders quickly and safely to customers across
          the UK and worldwide using reliable local and global couriers—including{" "}
          <strong>Royal Mail</strong>,{" "}
          <strong>Parcelforce</strong>,{" "}
          <strong>DHL</strong>,{" "}
          <strong>DPD</strong>,{" "}
          <strong>UPS</strong>, and{" "}
          <strong>Evri</strong>
          —selected based on your location.
        </p>

        {/* Order Processing & Dispatch */}
        <section className="mb-7 w-full min-w-0">

          <h2 className="mb-3 text-left text-[20px] font-bold sm:text-[22px] md:text-[24px]">
            Order Processing & Dispatch
          </h2>

          <ul className="w-full list-disc list-outside space-y-3 pl-5">

            <li className="break-words text-justify">
              <strong>Processing Time:</strong>{" "}
              In-stock orders are typically processed and dispatched within{" "}
              <strong>1–2 working days</strong> of cleared payment
              (Monday through Friday, excluding bank/public holidays). Orders placed
              over the weekend or on a holiday will begin processing on the next working day.
            </li>

            <li className="break-words text-justify">
              <strong>Out-of-Stock & Special Order Items:</strong>{" "}
              If an item is not currently listed as in-stock, dispatch and delivery
              time frames will differ from our standard schedule. Feel free to reach
              out to us for current lead times before placing your order.
            </li>

            <li className="break-words text-justify">
              <strong>Multiple-Item Orders:</strong>{" "}
              If your order contains both in-stock and special-order items, we may
              hold the order until all items are ready or dispatch available items
              separately at our discretion.
            </li>

            <li className="break-words text-justify">
              <strong>Click & Collect (Widnes):</strong>{" "}
              Local collection from our Widnes warehouse is available by prior
              arrangement. Please contact us before ordering to confirm stock
              availability and arrange a collection time.
            </li>

          </ul>
        </section>

        {/* Shipping & Logistics */}
        <section className="mb-7 w-full min-w-0">

          <h2 className="mb-3 text-left text-[20px] font-bold sm:text-[22px] md:text-[24px]">
            Shipping & Logistics
          </h2>

          <ul className="w-full list-disc list-outside space-y-3 pl-5">

            <li className="break-words text-justify">
              <strong>United Kingdom Domestic Shipping:</strong>{" "}
              Available via fully tracked and insured courier services.
              Standard UK mainland deliveries typically arrive within{" "}
              <strong>1–3 working days</strong> of dispatch.
              Please note that couriers do not operate on UK bank or public holidays,
              so no deliveries take place on those dates. Shipping charges will be
              calculated and added to the final invoice based on your delivery address.
            </li>

            <li className="break-words text-justify">
              <strong>UK Highlands & Islands:</strong>{" "}
              Deliveries to Northern Ireland, the Scottish Highlands and Islands,
              the Isle of Man, and the Channel Islands may incur additional courier
              surcharges and require an extra 1–2 working days for transit.
            </li>

            <li className="break-words text-justify">
              <strong>International Shipping:</strong>{" "}
              Global delivery is available. Prospective international buyers are
              requested to message us directly with their country and postal code
              to receive a competitive, custom freight quotation.
            </li>

            <li className="break-words text-justify">
              <strong>Customs, Duties & Taxes:</strong>{" "}
              International orders are shipped on a Delivered Duty Unpaid (DDU)
              basis unless stated otherwise at checkout. Any local import duties,
              customs fees, or VAT applied by the destination country are the
              responsibility of the buyer.
            </li>

            <li className="break-words text-justify">
              <strong>Order Tracking & Proof of Delivery:</strong>{" "}
              Once your order leaves our Widnes warehouse, you will receive an
              email confirmation containing your tracking number and a direct
              courier link to follow your delivery. High-value orders and
              specialist courier shipments require a signature upon delivery,
              so please ensure someone is available at the delivery address
              to sign for the parcel.
            </li>

          </ul>
        </section>

        {/* Heavy, Bulky & Restricted Items */}
        <section className="mb-7 w-full min-w-0">

          <h2 className="mb-3 text-left text-[20px] font-bold sm:text-[22px] md:text-[24px]">
            Heavy, Bulky & Restricted Items
          </h2>

          <ul className="w-full list-disc list-outside space-y-3 pl-5">

            <li className="break-words text-justify">
              Certain oversized automotive components, heavy power tools, or
              items containing lithium-ion batteries may require specialist
              courier handling and can be subject to regional shipping
              restrictions. Any applicable surcharges will be clearly
              calculated at checkout.
            </li>

          </ul>
        </section>

        {/* Delivery Issues & Damaged Parcels */}
        <section className="mb-7 w-full min-w-0">

          <h2 className="mb-3 text-left text-[20px] font-bold sm:text-[22px] md:text-[24px]">
            Delivery Issues & Damaged Parcels
          </h2>

          <ul className="w-full list-disc list-outside space-y-3 pl-5">

            <li className="break-words text-justify">
              <strong>Delivery Address & Failed Attempts:</strong>{" "}
              Please ensure your shipping address and contact details are
              accurate at checkout. If a parcel is returned to our Widnes
              warehouse due to an incorrect address or repeated missed
              delivery attempts, a redelivery fee may apply.
            </li>

            <li className="break-words text-justify">
              <strong>Damaged or Missing Items:</strong>{" "}
              Please inspect your parcel upon arrival. If an item arrives
              damaged in transit or if your order is incomplete, please
              notify us at{" "}
              <a
                href="mailto:info@plastixely.com"
                className="break-all font-bold italic text-blue01 underline underline-offset-2"
              >
                info@plastixely.com
              </a>{" "}
              within <strong>48 hours</strong> of delivery,
              including clear photos of the packaging and item, so we can
              resolve this promptly with the courier.
            </li>

          </ul>
        </section>

        {/* Questions & Support */}
        <section className="mt-7 w-full min-w-0">

          <h2 className="mb-3 text-left text-[20px] font-bold sm:text-[22px] md:text-[24px]">
            Questions & Support
          </h2>

          <p className="w-full break-words text-justify">
            If you have questions about an existing delivery or need a custom
            shipping quote for a bulk or international order, please contact
            our team at{" "}
            <a
              href="mailto:info@plastixely.com"
              className="break-all font-bold italic text-blue01 underline underline-offset-2"
            >
              info@plastixely.com
            </a>{" "}
            with your order number or delivery postcode. For information on
            returning an item, please see our{" "}
            <strong className="font-bold">
              <a href="/returns&refunds">
                Returns & Refunds
              </a>
            </strong>{" "}
            page.
          </p>

        </section>

      </article>
    </main>
  );
};

export default DeliveryInformation;
