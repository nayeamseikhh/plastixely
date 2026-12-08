
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

const FooterLayout02 = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-4 text-center text-white font-poppins font-semibold text-lg leading-7 md:text-xl">
      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/weclome-to-our-world">
        {t("welcomeToOurWorld")}
      </Link>

      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/get-in-touch">
        {t("getInTouch")}
      </Link>

      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/delivery-information">{t("deliveryInformation")}</Link>

      <Link className="whitespace-normal text-white font-poppins font-semibold" to="/warranty">
        {t("warranty")}
      </Link>
    </div>
  );
};

export default FooterLayout02;
