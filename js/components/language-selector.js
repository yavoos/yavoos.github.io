
export class LanguageSelector {
    constructor({
        languages,
        selectedLanguage,
        onChange
    }) {
        this.languages = languages;
        this.selectedLanguage = selectedLanguage;
        this.onChange = onChange;

        this.element = null;
        this.select = null;
    }

    render() {
        const wrapper = document.createElement("div");

        wrapper.className = "language-selector";

        const icon = document.createElement("span");

        icon.className = "language-selector-icon";
        icon.setAttribute("aria-hidden", "true");

        icon.innerHTML = `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M2 12h20"></path>
                <ellipse
                    cx="12"
                    cy="12"
                    rx="4"
                    ry="10"
                ></ellipse>
            </svg>
        `;

        const select = document.createElement("select");

        select.className = "language-select";
        select.id = "privacy-language";

        this.languages.forEach(language => {
            const option = document.createElement("option");

            option.value = language.code;
            option.textContent = language.name;
            option.lang = language.code;

            select.appendChild(option);
        });

        select.value = this.selectedLanguage;

        select.addEventListener("change", event => {
            this.onChange?.(event.target.value);
        });

        wrapper.append(icon, select);

        this.element = wrapper;
        this.select = select;

        this.setLanguage(this.selectedLanguage);

        return wrapper;
    }

    setLanguage(languageCode) {
        this.selectedLanguage = languageCode;

        if (!this.select) {
            return;
        }

        const language = this.languages.find(
            item => item.code === languageCode
        );

        this.select.value = languageCode;

        this.select.setAttribute(
            "aria-label",
            language?.selectorLabel ?? "Select language"
        );
    }
}
