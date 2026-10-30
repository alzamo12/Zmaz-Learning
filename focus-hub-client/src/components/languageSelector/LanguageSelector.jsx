
import { useEffect, useState } from "react";

const LanguageSelector = () => {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((item) =>
        item.startsWith("googtrans=")
      );

    if (cookie?.includes("/bn")) {
      setLanguage("bn");
    }
  }, []);

  const changeLanguage = (lang) => {
    const value = lang === "bn" ? "/en/bn" : "/en/en";

    // Google Translate uses this cookie
    document.cookie = `googtrans=${value};path=/`;

    // Also set cookie for the current domain
    document.cookie = `googtrans=${value};path=/;SameSite=Lax`;

    setLanguage(lang);

    window.location.reload();
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage("en")}
        className={`px-3 py-2 rounded-lg ${
          language === "en"
            ? "bg-sky-600 text-white"
            : "bg-base-200"
        }`}
      >
        English
      </button>

      <button
        onClick={() => changeLanguage("bn")}
        className={`px-3 py-2 rounded-lg ${
          language === "bn"
            ? "bg-sky-600 text-white"
            : "bg-base-200"
        }`}
      >
        বাংলা
      </button>
    </div>
  );
};

export default LanguageSelector;
