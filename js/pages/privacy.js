
import {
    DEFAULT_LANGUAGE,
    privacyLanguages
} from "../data/privacy-languages.js";

import {
    detectLanguage,
    updateLanguageUrl
} from "../modules/language-detector.js";

import {
    LanguageSelector
} from "../components/language-selector.js";

import {
    PrivacyLoader
} from "../modules/privacy-loader.js";


function initializePrivacyPage() {
    const content = document.querySelector(
        "#privacy-policy-content"
    );

    const selectorContainer = document.querySelector(
        "#language-selector"
    );

    const title = document.querySelector(
        "#privacy-title"
    );

    const kvkkLink = document.querySelector(
        "#kvkk-link"
    );

    if (
        !content ||
        !selectorContainer ||
        !title ||
        !kvkkLink
    ) {
        return;
    }

    const loader = new PrivacyLoader(content);

    const selector = new LanguageSelector({
        languages: privacyLanguages,
        selectedLanguage: DEFAULT_LANGUAGE,
        onChange: language => {
            changeLanguage(language, true);
        }
    });

    selectorContainer.replaceChildren(
        selector.render()
    );

    async function changeLanguage(
        languageCode,
        updateUrl = false
    ) {
        const activeLanguage = await loader.load(
            languageCode
        );

        if (!activeLanguage) {
            return;
        }

        const language = privacyLanguages.find(
            item => item.code === activeLanguage
        );

        if (!language) {
            return;
        }

        document.documentElement.lang = language.code;

        document.title =
            `${language.title} — Tombi's Cozy World`;

        title.textContent = language.title;

        selector.setLanguage(language.code);

        // Show KVKK link only in Turkish
        kvkkLink.hidden = language.code !== "tr";

        if (updateUrl) {
            updateLanguageUrl(language.code);
        }
    }

    const initialLanguage = detectLanguage();

    changeLanguage(initialLanguage);
}


initializePrivacyPage();
