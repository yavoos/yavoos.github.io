
import {
    DEFAULT_LANGUAGE,
    privacyLanguages
} from "../data/privacy-languages.js";


export function normalizeLanguage(language) {
    if (typeof language !== "string") {
        return null;
    }

    const normalized = language
        .trim()
        .replace(/_/g, "-")
        .toLowerCase();

    const exactMatch = privacyLanguages.find(
        item => item.code.toLowerCase() === normalized
    );

    if (exactMatch) {
        return exactMatch.code;
    }

    const primaryLanguage = normalized.split("-")[0];

    // Spanish
    if (primaryLanguage === "es") {
        return "es-MX";
    }

    // Traditional Chinese
    if (
        normalized.startsWith("zh-hant") ||
        normalized === "zh-tw" ||
        normalized === "zh-hk" ||
        normalized === "zh-mo"
    ) {
        return "zh-Hant";
    }

    // Other supported languages
    const primaryMatch = privacyLanguages.find(
        item => item.code.toLowerCase() === primaryLanguage
    );

    return primaryMatch?.code ?? null;
}


export function detectLanguage() {
    const params = new URLSearchParams(
        window.location.search
    );

    const requestedLanguage = normalizeLanguage(
        params.get("lang")
    );

    if (requestedLanguage) {
        return requestedLanguage;
    }

    const browserLanguages = navigator.languages?.length
        ? navigator.languages
        : [navigator.language];

    for (const language of browserLanguages) {
        const supportedLanguage = normalizeLanguage(language);

        if (supportedLanguage) {
            return supportedLanguage;
        }
    }

    return DEFAULT_LANGUAGE;
}


export function updateLanguageUrl(language) {
    const url = new URL(window.location.href);

    url.searchParams.set("lang", language);

    window.history.replaceState(
        null,
        "",
        url.toString()
    );
}
