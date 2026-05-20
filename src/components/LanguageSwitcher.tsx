import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = (): void => {
    const newLang = i18n.language === "zh" ? "en" : "zh";
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      type="button"
      className="lang-switch"
      onClick={toggleLanguage}
      aria-label="Switch language"
    >
      <Globe size={16} />
      <span>{i18n.language === "zh" ? "EN" : "中"}</span>
    </button>
  );
}
