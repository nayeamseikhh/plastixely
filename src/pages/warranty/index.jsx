
const Warranty = () => {
  return (
    <main className="w-full bg-white px-4 py-6 text-black sm:px-6 md:px-8 md:py-8">

      {/* Centered Content Container */}
      <article className="mx-auto w-full max-w-275 font-poppins text-[17px] font-normal leading-[1.6] sm:text-[18px]">

        {/* Page Title */}
        <h1 className="mb-7 text-start text-[22px] font-bold leading-tight sm:text-[24px] md:text-[26px]">
          Product Warranty
        </h1>

        {/* Introduction */}
        <p className="mx-auto mb-8 w-full text-justify text-[17px] leading-[1.6] sm:text-[18px] md:text-[18px]">
          Warranty terms vary across our product range depending on the item's
          condition and manufacturer.{" "}
          <strong className="font-bold italic">
            FD Plastix, Toolz & Sparez Ltd
          </strong>{" "}
          provides its own independent warranty on select items, while others
          are covered by a direct manufacturer warranty. Specific coverage
          details—including the duration and type of guarantee—are clearly
          listed within each product description. If a listing does not specify
          a warranty period, please contact our team at{" "}
          <a
            href="mailto:info@plastixely.com"
            className="break-words font-bold italic text-blue01 underline underline-offset-2"
          >
            info@plastixely.com
          </a>{" "}
          prior to ordering for confirmation. These warranties are provided in
          addition to, and do not affect, your mandatory statutory consumer
          rights under applicable UK, EU, or local international laws.
        </p>

        {/* What Is Covered */}
        <section className="mb-9">

          <h2 className="mb-6 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            What Is Covered
          </h2>

          <ul className="list-disc list-outside pl-6 space-y-5 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">

            <li className="text-justify">
              <strong className="font-bold">Manufacturing Defects:</strong>{" "}
              Faults in materials or workmanship occurring under normal,
              intended use within the timeframe stated on the product listing.
            </li>

            <li className="text-justify">
              <strong className="font-bold">Manufacturer Warranties:</strong>{" "}
              Where an item includes an official brand warranty, our team will
              assist you in facilitating a claim, repair, or replacement
              directly with the manufacturer.
            </li>

            <li className="text-justify">
              <strong className="font-bold">Included Components:</strong>{" "}
              Faulty fittings, fasteners, or hardware supplied as part of the
              original purchase.
            </li>

          </ul>
        </section>

        {/* What Is Not Covered */}
        <section className="mb-9">

          <h2 className="mb-5 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            What Is Not Covered
          </h2>

          <p className="mb-5 text-justify text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">
            To ensure fair and transparent coverage, warranties do not apply to:
          </p>

          <ul className="list-disc list-outside pl-6 space-y-5 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">

            <li className="text-justify">
              <strong className="font-bold">
                Consumables & Normal Wear and Tear:
              </strong>{" "}
              Routine wear on consumable items and components, including blades,
              drill bits, carbon brushes, bulbs, filters, or brake pads, as well
              as cosmetic scratches and scuffs.
            </li>

            <li className="text-justify">
              <strong className="font-bold">
                Improper Use or Installation:
              </strong>{" "}
              Damage resulting from incorrect fitting, improper installation,
              misuse, neglect, accidental impact, or unauthorised modifications.
            </li>

            <li className="text-justify">
              <strong className="font-bold">
                Unintended Commercial Use:
              </strong>{" "}
              Commercial, trade, or heavy industrial use on power tools and
              equipment rated strictly for DIY or domestic applications.
            </li>

            <li className="text-justify">
              <strong className="font-bold">
                Environmental & Electrical Damage:
              </strong>{" "}
              Electrical faults caused by incorrect voltage, power surges,
              water ingress, or exposure to extreme temperatures and
              incompatible chemicals.
            </li>

          </ul>
        </section>

        {/* How to Make a Warranty Claim */}
        <section className="mt-9">

          <h2 className="mb-6 text-start text-[20px] font-bold sm:text-[21px] md:text-[22px]">
            How to Make a Warranty Claim
          </h2>

          <ul className="list-disc list-outside pl-6 space-y-5 text-[16px] leading-[1.6] sm:text-[17px] md:text-[18px]">

            <li className="text-justify">
              <strong className="font-bold">Contact Us:</strong>{" "}
              Email{" "}
              <a
                href="mailto:info@plastixely.com"
                className="break-words font-bold italic text-blue01 underline underline-offset-2"
              >
                info@plastixely.com
              </a>{" "}
              with your order number, a brief description of the issue, and
              clear photos or a short video showing the fault.
            </li>

            <li className="text-justify">
              <strong className="font-bold">Assessment:</strong>{" "}
              Our team in Widnes will review your claim within{" "}
              <strong className="font-bold">1–2 business days</strong> and
              advise on the next steps.
            </li>

            <li className="text-justify">
              <strong className="font-bold">Return Postage Costs:</strong>{" "}
              If an item needs to be returned for inspection, we will provide
              a prepaid return label or reimburse reasonable standard postage
              costs once a manufacturing fault is confirmed. If the returned
              item is found to have no fault, or the issue falls outside of
              warranty coverage (such as misuse or normal wear and tear), the
              customer will be responsible for return shipping costs.
            </li>

            <li className="text-justify">
              <strong className="font-bold">Resolution:</strong>{" "}
              If the fault is covered, we will arrange a replacement part,
              repair, or refund in line with the item's warranty terms and
              applicable consumer rights.
            </li>

          </ul>
        </section>

      </article>
    </main>
  );
};

export default Warranty;
