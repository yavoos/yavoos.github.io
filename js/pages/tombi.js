import { tombiFeatures } from "../data/tombi-features.js";

import { renderFeatureGallery } from "../modules/feature-gallery.js";

const featureGrid = document.querySelector("#feature-grid");

renderFeatureGallery(featureGrid, tombiFeatures);