import { FeatureCard } from "../components/feature-card.js";

export function renderFeatureGallery(container, features) {
    if (!container) {
        return;
    }

    const fragment = document.createDocumentFragment();

    features.forEach((feature) => {
        const card = new FeatureCard(feature);

        fragment.appendChild(card.render());
    });

    container.replaceChildren(fragment);
}