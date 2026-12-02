
import {
    DEFAULT_LANGUAGE,
    privacyLanguages
} from "../data/privacy-languages.js";


export class PrivacyLoader {
    constructor(container) {
        this.container = container;

        this.cache = new Map();

        this.requestId = 0;

        this.cache.set(
            DEFAULT_LANGUAGE,
            container.innerHTML
        );
    }

    async getContent(language) {
        const supportedLanguage = privacyLanguages.some(
            item => item.code === language
        );

        if (!supportedLanguage) {
            throw new Error("Unsupported language.");
        }

        if (this.cache.has(language)) {
            return this.cache.get(language);
        }

        const fileUrl = new URL(
            `../../privacy/translations/${language}.html`,
            import.meta.url
        );

        const response = await fetch(fileUrl);

        if (!response.ok) {
            throw new Error(
                `Privacy policy could not be loaded: ${language}`
            );
        }

        const content = await response.text();

        if (!content.trim()) {
            throw new Error(
                `Privacy policy is empty: ${language}`
            );
        }

        this.cache.set(language, content);

        return content;
    }

    async load(language) {
        const currentRequest = ++this.requestId;

        this.container.setAttribute(
            "aria-busy",
            "true"
        );

        let content;
        let activeLanguage = language;

        try {
            content = await this.getContent(language);
        } catch (error) {
            console.error(error);

            activeLanguage = DEFAULT_LANGUAGE;

            content = this.cache.get(DEFAULT_LANGUAGE);
        }

        // Ignore outdated requests
        if (currentRequest !== this.requestId) {
            return null;
        }

        this.container.innerHTML = content;

        this.container.lang = activeLanguage;

        this.container.removeAttribute("aria-busy");

        return activeLanguage;
    }
}
