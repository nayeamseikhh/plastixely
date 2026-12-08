
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

const FooterLayout03 = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-4 text-center text-white font-poppins font-semibold text-lg leading-7 md:text-xl">
      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/privacy-policy">
        {t("privacyPolicy")}
      </Link>

      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/terms-and-condition">
        {t("termsAndConditions")}
      </Link>

      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/returns&refunds">
        {t("returns&refunds")}
      </Link>

      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/cancellation-policy">
        {t("cancellationPolicy")}
      </Link>
    </div>
  );
};

export default FooterLayout03;
