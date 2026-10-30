
import { useEffect } from "react";

const GoogleTranslate = () => {
  useEffect(() => {
    // Avoid loading the Google script more than once
    if (window.google?.translate) return;

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,bn",
          autoDisplay: false,
          layout:
            window.google.translate.TranslateElement
              .InlineLayout.SIMPLE,
        },
        "google_translate_element"
      );
    };

    const existingScript = document.querySelector(
      'script[src*="translate.google.com/translate_a/element.js"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");

      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      // Don't remove the Google script:
      // other components may still need it.
    };
  }, []);

  return (
    <div
      id="google_translate_element"
      style={{ display: "none" }}
    />
  );
};

export default GoogleTranslate;
