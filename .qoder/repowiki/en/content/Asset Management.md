# Asset Management

<cite>
**Referenced Files in This Document**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document describes asset management and media organization for the portfolio website. It focuses on how logos, icons, and portfolio images are organized under the assets directory, how the logo system integrates SVG icons for design tools and PNG assets for brand recognition, and how images are optimized and presented. It also explains the relationship between asset organization and portfolio presentation, including the image comparison slider and project showcases. Best practices for optimization, loading performance, and maintaining consistent visual identity across screen sizes and themes are provided.

## Project Structure
The project follows a flat structure with an assets directory containing logo subfolder and several image assets. The main HTML file references assets directly in multiple sections: hero portrait, skill icons, project showcases, and the image comparison slider.

```mermaid
graph TB
A["index.html"] --> B["assets/"]
B --> C["assets/logo/"]
B --> D["assets/alex_portrait.png"]
B --> E["assets/project_fintech.png"]
B --> F["assets/project_furniture.png"]
B --> G["assets/project_branding.png"]
C --> H["assets/logo/Canva-Logo-Black-Iconic-Representation-PNG-thumb.png"]
C --> I["assets/logo/Laravel.svg"]
C --> J["assets/logo/wordpress.png"]
C --> K["assets/logo/openai.svg"]
C --> L["assets/logo/cursor.png"]
C --> M["assets/logo/mylogo.png"]
C --> N["assets/logo/claude-ai.png"]
```

**Diagram sources**
- [index.html](file://index.html)
- [styles.css](file://styles.css)

**Section sources**
- [index.html](file://index.html)
- [styles.css](file://styles.css)

## Core Components
- Assets directory layout:
  - assets/logo/: Contains brand and tool logos in both vector (SVG) and raster (PNG) formats.
  - assets/: Root-level images for hero portraits and project showcases.
- Logo system:
  - SVG icons for design tools and vector graphics.
  - PNG assets for brand recognition and fallbacks.
- Portfolio presentation:
  - Project showcase cards with hover overlays and alt text.
  - Image comparison slider integrating before/after images with accessibility attributes.

Key implementation references:
- Hero portrait image with alt text.
- Skill icons using both SVG and PNG assets.
- Project showcase images with alt text.
- Image comparison slider with data attributes and alt attributes.

**Section sources**
- [index.html](file://index.html)
- [styles.css](file://styles.css)

## Architecture Overview
The asset architecture centers around the HTML document’s references to images and the CSS styling that ensures consistent presentation across themes and breakpoints. JavaScript powers interactive elements like the image comparison slider.

```mermaid
graph TB
subgraph "HTML"
H1["index.html"]
end
subgraph "CSS"
S1["styles.css"]
end
subgraph "JS"
J1["script.js"]
end
subgraph "Assets"
A1["assets/alex_portrait.png"]
A2["assets/project_fintech.png"]
A3["assets/project_furniture.png"]
A4["assets/project_branding.png"]
A5["assets/logo/*.svg"]
A6["assets/logo/*.png"]
end
H1 --> S1
H1 --> J1
H1 --> A1
H1 --> A2
H1 --> A3
H1 --> A4
H1 --> A5
H1 --> A6
J1 --> H1
S1 --> H1
```

**Diagram sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

## Detailed Component Analysis

### Logo System and Brand Assets
- SVG logos:
  - Used for crisp rendering at any size and for tools like Laravel and OpenAI.
  - Benefits: scalable, lightweight, themeable via CSS.
- PNG logos:
  - Used for brand recognition and when vector support is not desired.
  - Benefits: broad compatibility, predictable rendering.
- Implementation patterns:
  - Skill icons use both SVG and PNG assets with alt text for accessibility.
  - The logo area in navigation and footer uses text-based branding with commented SVG fallback.

Concrete examples from the codebase:
- SVG tool icons in skills grid.
- PNG brand/tool icons in skills grid.
- Alt text on all images for accessibility.

Best practices:
- Prefer SVG for icons and vector graphics.
- Provide PNG fallbacks for legacy environments.
- Use descriptive alt text for meaningful images.

**Section sources**
- [index.html](file://index.html)
- [styles.css](file://styles.css)

### Portfolio Images and Project Showcases
- Hero portrait image:
  - Located under assets and referenced in the hero section.
  - Has alt text for accessibility.
- Project showcase images:
  - Three project images referenced in the featured work section.
  - Each image has alt text describing the project.
- Styling:
  - Project cards use aspect ratios and object-fit to maintain consistent layouts.
  - Hover effects enhance engagement while preserving alt text semantics.

Integration points:
- Project card images are part of the grid layout.
- Hover overlays provide additional interactivity without affecting alt text.

**Section sources**
- [index.html](file://index.html)
- [styles.css](file://styles.css)

### Image Comparison Slider
The slider enables users to compare two images (before/after) by dragging a handle. It uses CSS clip-path to reveal the “after” image progressively.

```mermaid
sequenceDiagram
participant U as "User"
participant DOM as "DOM"
participant JS as "script.js"
participant CSS as "styles.css"
U->>DOM : "Drag slider handle"
DOM->>JS : "mousedown/touchstart"
JS->>JS : "set isDragging=true"
JS->>DOM : "mousemove/touchmove"
JS->>CSS : "apply clip-path to '.comparison-after'"
JS->>DOM : "update handle position"
U->>DOM : "Release mouse/touch"
JS->>JS : "set isDragging=false"
```

**Diagram sources**
- [script.js](file://script.js)
- [styles.css](file://styles.css)

Implementation highlights:
- Data attributes define the before/after images for the slider.
- Alt attributes on images ensure accessibility.
- CSS clip-path creates the sliding reveal effect.
- Touch and mouse events are handled for cross-device compatibility.

**Section sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

### Accessibility and Semantic Markup
- Alt text:
  - All images include alt attributes describing the content or purpose.
- ARIA:
  - Social icons include aria-label attributes for assistive technologies.
- Semantic structure:
  - Images are placed within logical containers (hero, project cards, slider) to preserve context.

Examples:
- Hero portrait alt text.
- Project showcase alt text.
- Social icons aria-label attributes.

**Section sources**
- [index.html](file://index.html)

## Dependency Analysis
Asset dependencies are declared in the HTML and styled via CSS. JavaScript dynamically controls the image comparison slider.

```mermaid
graph LR
HTML["index.html"] --> IMG1["assets/alex_portrait.png"]
HTML --> IMG2["assets/project_fintech.png"]
HTML --> IMG3["assets/project_furniture.png"]
HTML --> IMG4["assets/project_branding.png"]
HTML --> LOGO1["assets/logo/Laravel.svg"]
HTML --> LOGO2["assets/logo/Canva-Logo-Black-Iconic-Representation-PNG-thumb.png"]
HTML --> LOGO3["assets/logo/openai.svg"]
HTML --> SLIDER[".image-comparison-slider"]
JS["script.js"] --> SLIDER
CSS["styles.css"] --> SLIDER
CSS --> ".project-img-wrapper img"
CSS --> ".hero-portrait-img"
```

**Diagram sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

**Section sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

## Performance Considerations
- Image formats:
  - Use SVG for icons and vector graphics to reduce payload and improve scalability.
  - Use PNG for raster brand assets where vector is not suitable.
- Object-fit and aspect ratios:
  - CSS object-fit and aspect-ratio ensure consistent layouts without extra markup.
- Lazy loading:
  - Consider lazy-loading offscreen images to improve initial load performance.
- Compression:
  - Compress PNG and JPEG assets to reduce transfer size.
- Responsive images:
  - Serve appropriately sized images for different breakpoints to minimize bandwidth.
- Preloading:
  - Preload critical hero images to improve perceived performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Broken image paths:
  - Verify asset paths in HTML match the actual assets directory structure.
- Slider not responding:
  - Ensure the slider container and handle elements exist and are initialized by JavaScript.
- Alt text not announced:
  - Confirm alt attributes are present on images and accessible tools announce them.
- Visual artifacts on hover:
  - Check CSS transitions and transforms for conflicts with image scaling.

**Section sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

## Conclusion
The portfolio’s asset management strategy combines SVG and PNG assets for logos and icons, and carefully chosen raster images for portfolio showcases. The image comparison slider demonstrates robust interactivity powered by CSS and JavaScript. By following best practices for optimization, accessibility, and responsive design, the site maintains a consistent visual identity across devices and themes while delivering strong performance.