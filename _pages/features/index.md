---
layout: article
title: Features
seo_title: "pagenorma Features for Literary Translators"
heading: "Features"
description: "Explore pagenorma features: smart pacing and deadlines, translation QA and glossary analysis, earnings tracking, file integrations, multilingual support, and local-first privacy."
permalink: /features/
parent_title: pagenorma
parent_url: /
related:
  - /features/pacing/
  - /features/analysis/
  - /features/metrics/
  - /features/integrations/
  - /features/multilanguage/
  - /features/privacy/
---
## Built for the way translators actually work

pagenorma is a browser-based workspace for literary translators. Explore the features that help you track pace, protect your earnings, and keep long manuscripts consistent.

<div class="feature-index-grid">
  {% for feat in site.data.features.features_list %}
    <a class="feature-index-card" href="{{ feat.url | relative_url }}">
      <img class="feature-index-card-image" src="{{ feat.image | relative_url }}" alt="{{ feat.title }}" loading="lazy">
      <div class="feature-index-card-body">
        <span class="feature-row-badge">{{ feat.badge }}</span>
        <h2 class="feature-index-card-title">{{ feat.title }}</h2>
        <p class="feature-index-card-text">{{ feat.description | strip_html }}</p>
        <span class="feature-link">Learn more <span aria-hidden="true">→</span></span>
      </div>
    </a>
  {% endfor %}
</div>

<div class="feature-page-cta">
  <p class="feature-page-cta-title">See pagenorma on a real project</p>
  <p class="feature-page-cta-text">Load a sample manuscript and explore pacing, earnings, and side-by-side QA right away.</p>
  <div class="hero-actions">
    <a href="/app" class="btn-primary js-demo-cta" data-cta="features-index">Explore the demo project</a>
    <a href="{{ '/app' | relative_url }}" class="btn-secondary">Open app</a>
  </div>
  <p class="feature-page-cta-note">Free to start. No credit card.</p>
</div>
