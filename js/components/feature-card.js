export class FeatureCard {
    constructor({ title, description }) {
        this.title = title;
        this.description = description;
    }

    render() {
        const card = document.createElement("article");
        card.className = "feature-card";

        const title = document.createElement("h3");
        title.textContent = this.title;

        const description = document.createElement("p");
        description.textContent = this.description;

        card.append(title, description);

        return card;
    }
}