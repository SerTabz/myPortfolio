# Theme System

<cite>
**Referenced Files in This Document**
- [index.html](file://index.html)
- [styles.css](file://styles.css)
- [script.js](file://script.js)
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
This document explains the theme system implementation used in the portfolio website. It focuses on how CSS custom properties enable a unified dark/light theme across the site, how color tokens are organized, how typography integrates with Google Fonts, and how theme-aware styling is applied to sections and interactive elements. It also covers the practical implications for developers who want to implement similar systems, including configuration options, consistency strategies, and fallback mechanisms.

## Project Structure
The theme system spans three files:
- index.html: Declares theme classes on sections and provides interactive elements.
- styles.css: Defines CSS custom properties, theme classes, and theme-aware component styles.
- script.js: Implements scroll effects, modals, animations, and scroll reveal; does not include theme switching logic.

```mermaid
graph TB
HTML["index.html<br/>Sections with theme classes"] --> CSS["styles.css<br/>CSS custom properties + theme classes"]
HTML --> JS["script.js<br/>Interactive behaviors"]
CSS --> HTML
JS --> HTML
```

**Diagram sources**
- [index.html:70-120](file://index.html#L70-L120)
- [styles.css:5-37](file://styles.css#L5-L37)
- [script.js:1-20](file://script.js#L1-L20)

**Section sources**
- [index.html:1-694](file://index.html#L1-L694)
- [styles.css:1-125](file://styles.css#L1-L125)
- [script.js:1-243](file://script.js#L1-L243)

## Core Components
The theme system is built around:
- CSS custom properties in :root for color tokens and layout tokens
- Theme classes (.theme-dark, .theme-light) applied to sections
- Typography tokens integrated with Google Fonts
- Transition tokens for smooth theme-aware animations

Key implementation highlights:
- Color tokens: --bg-dark, --bg-light, --text-dark-primary, --text-light-primary, --accent-coral, and border tokens
- Typography tokens: --font-headings and --font-body
- Transition tokens: --transition-smooth and --transition-fast
- Theme classes: .theme-dark and .theme-light set background and text colors for sections

These tokens are consumed throughout the stylesheet to keep theme styling centralized and consistent.

**Section sources**
- [styles.css:5-37](file://styles.css#L5-L37)
- [styles.css:112-121](file://styles.css#L112-L121)
- [styles.css:128-146](file://styles.css#L128-L146)

## Architecture Overview
The theme architecture relies on CSS custom properties and theme classes. Sections declare their theme via class attributes, and CSS selectors apply the appropriate tokens. Interactive elements (buttons, links, cards) consume the same tokens to remain consistent with the section’s theme.

```mermaid
graph TB
Root[":root<br/>CSS custom properties"] --> Body["body<br/>inherits tokens"]
Root --> ThemeDark[".theme-dark<br/>background/text tokens"]
Root --> ThemeLight[".theme-light<br/>background/text tokens"]
ThemeDark --> SectionHero["Section Hero"]
ThemeDark --> SectionExperience["Section Experience"]
ThemeDark --> Footer["Footer"]
ThemeLight --> SectionAbout["Section About"]
ThemeLight --> SectionSkills["Section Skills"]
ThemeLight --> SectionContact["Section Contact"]
SectionHero --> Buttons["Buttons & Links<br/>use tokens"]
SectionAbout --> Cards["Cards & Icons<br/>use tokens"]
SectionExperience --> Timeline["Timeline & Markers<br/>use tokens"]
SectionSkills --> Grid["Skill Grid<br/>use tokens"]
SectionContact --> Modal["Modal & Form<br/>use tokens"]
Footer --> FooterLinks["Footer Links<br/>use tokens"]
```

**Diagram sources**
- [styles.css:5-37](file://styles.css#L5-L37)
- [styles.css:112-121](file://styles.css#L112-L121)
- [index.html:70-120](file://index.html#L70-L120)
- [index.html:122-214](file://index.html#L122-L214)
- [index.html:216-287](file://index.html#L216-L287)
- [index.html:289-412](file://index.html#L289-L412)
- [index.html:414-526](file://index.html#L414-L526)
- [index.html:528-613](file://index.html#L528-L613)
- [index.html:664-688](file://index.html#L664-L688)

## Detailed Component Analysis

### CSS Custom Properties and Token System
- Color tokens:
  - Dark theme: --bg-dark, --bg-dark-card, --text-dark-primary, --text-dark-secondary, --text-dark-muted, --border-dark, --border-dark-hover
  - Light theme: --bg-light, --bg-light-card, --text-light-primary, --text-light-secondary, --text-light-muted, --border-light, --border-light-hover
  - Accent: --accent-coral and derived --accent-coral-rgb and --accent-coral-glow
- Typography tokens:
  - Headings: --font-headings ('Outfit')
  - Body: --font-body ('Inter')
- Layout and transitions:
  - Max width: --max-width
  - Transitions: --transition-smooth and --transition-fast

These tokens are referenced across the stylesheet to ensure consistent theming.

**Section sources**
- [styles.css:5-37](file://styles.css#L5-L37)

### Theme Classes and Section Theming
- .theme-dark sets background and text colors for dark-themed sections
- .theme-light sets background and text colors for light-themed sections
- Section headers and titles adapt to the parent theme via descendant selectors

Examples from the codebase:
- Hero section uses class "theme-dark"
- About section uses class "theme-light"
- Experience section uses class "theme-dark"
- Skills section uses class "theme-light"
- Contact section uses class "theme-light"
- Footer uses class "theme-dark"

Theme-aware typography and color usage:
- Section titles change color based on parent theme
- Accent color is consistently applied via --accent-coral

**Section sources**
- [styles.css:112-121](file://styles.css#L112-L121)
- [styles.css:147-154](file://styles.css#L147-L154)
- [index.html:70-120](file://index.html#L70-L120)
- [index.html:122-214](file://index.html#L122-L214)
- [index.html:216-287](file://index.html#L216-L287)
- [index.html:289-412](file://index.html#L289-L412)
- [index.html:414-526](file://index.html#L414-L526)
- [index.html:528-613](file://index.html#L528-L613)
- [index.html:664-688](file://index.html#L664-L688)

### Typography Integration with Google Fonts
- Headings font: Outfit (weights 400–800)
- Body font: Inter (weights 300–600)
- Fonts are preconnected and loaded via Google Fonts in the head

Typography tokens are applied to headings, titles, and UI text to maintain consistent typographic hierarchy across themes.

**Section sources**
- [index.html:14-19](file://index.html#L14-L19)
- [styles.css:29-31](file://styles.css#L29-L31)
- [styles.css:128-146](file://styles.css#L128-L146)

### Theme-Aware Interactive Elements
Buttons and links consume tokens to remain consistent with the section theme:
- Primary buttons: use --accent-coral for background and hover effects
- Outline buttons (light theme): use --border-light and --text-light-primary
- Outline buttons (dark theme): use --border-dark and --text-dark-primary
- Text links: use --text-dark-primary and --accent-coral on hover
- Modal content: uses --bg-light and --text-light-primary for light theme sections

Hover and focus states are animated using transition tokens for smoothness.

**Section sources**
- [styles.css:175-203](file://styles.css#L175-L203)
- [styles.css:222-252](file://styles.css#L222-L252)
- [styles.css:254-292](file://styles.css#L254-L292)
- [styles.css:294-345](file://styles.css#L294-L345)
- [styles.css:1251-1305](file://styles.css#L1251-L1305)
- [styles.css:1364-1384](file://styles.css#L1364-L1384)

### Navigation Styling and Theme Consistency
- Navigation container uses --border-dark for dark sections and adapts to theme via .theme-dark
- Links use --text-dark-secondary and change to white on hover
- Active link underline uses --accent-coral
- Download CV button uses --border-dark and --accent-coral glow on hover

These styles ensure navigation remains readable and consistent across theme boundaries.

**Section sources**
- [styles.css:351-453](file://styles.css#L351-L453)
- [index.html:30-68](file://index.html#L30-L68)

### Smooth Transitions and Animations
- Transition tokens define easing curves for theme-aware animations
- Scrollbar colors adapt to the current theme
- Buttons and cards animate with transforms and shadows using transition tokens
- Modal overlay and content animate in with staggered transitions

**Section sources**
- [styles.css:33-37](file://styles.css#L33-L37)
- [styles.css:64-80](file://styles.css#L64-L80)
- [styles.css:175-203](file://styles.css#L175-L203)
- [styles.css:1251-1289](file://styles.css#L1251-L1289)

## Dependency Analysis
The theme system depends on:
- CSS custom properties for centralized color and layout tokens
- Theme classes on sections to scope token usage
- Descendant selectors to apply theme-aware typography and colors
- Transition tokens to unify animation timing

```mermaid
graph TB
Props["CSS custom properties<br/>:root"] --> Tokens["Tokens used by<br/>sections/buttons/cards"]
ThemeClasses[".theme-dark/.theme-light"] --> Tokens
Tokens --> Sections["Sections"]
Tokens --> Buttons["Buttons & Links"]
Tokens --> Cards["Cards & Modals"]
Tokens --> Nav["Navigation"]
```

**Diagram sources**
- [styles.css:5-37](file://styles.css#L5-L37)
- [styles.css:112-121](file://styles.css#L112-L121)
- [styles.css:112-121](file://styles.css#L112-L121)

**Section sources**
- [styles.css:5-37](file://styles.css#L5-L37)
- [styles.css:112-121](file://styles.css#L112-L121)

## Performance Considerations
- CSS custom properties are evaluated at render time; keep the number of tokens reasonable to avoid excessive recalculation
- Prefer token-based colors over hardcoded values to reduce maintenance overhead
- Use transition tokens to balance visual appeal with performance; avoid overly heavy transforms or shadows on low-powered devices
- Keep theme classes scoped to sections to minimize cascade complexity

## Troubleshooting Guide
Common issues and resolutions:
- Inconsistent colors across components
  - Ensure all components reference tokens (e.g., --bg-dark, --text-dark-primary) instead of hardcoding values
  - Verify that the parent section has the correct theme class (.theme-dark or .theme-light)
- Typography not adapting to theme
  - Confirm that typography selectors use tokens (e.g., --font-headings, --font-body)
  - Check that section titles use descendant selectors to inherit theme colors
- Buttons or links not matching the section theme
  - Verify that button variants (outline vs primary) match the intended theme class
  - Confirm that hover/focus states use transition tokens for smoothness
- Modal or form elements not respecting theme
  - Ensure modal content and form controls reference light theme tokens when inside .theme-light sections
  - Check that the modal overlay uses backdrop-filter and theme-aware background tokens

Fallback mechanisms:
- If a token is missing, the browser falls back to the cascade; ensure base styles are defined in :root and section classes
- If a component lacks a theme-aware variant, add a new variant class that consumes the appropriate tokens

**Section sources**
- [styles.css:5-37](file://styles.css#L5-L37)
- [styles.css:112-121](file://styles.css#L112-L121)
- [styles.css:128-146](file://styles.css#L128-L146)
- [styles.css:175-203](file://styles.css#L175-L203)
- [styles.css:222-252](file://styles.css#L222-L252)
- [styles.css:254-292](file://styles.css#L254-L292)
- [styles.css:294-345](file://styles.css#L294-L345)
- [styles.css:1251-1305](file://styles.css#L1251-L1305)
- [styles.css:1364-1384](file://styles.css#L1364-L1384)

## Conclusion
The portfolio’s theme system centers on CSS custom properties and theme classes to create a consistent, maintainable dark/light theme across sections and interactive elements. By organizing color tokens, typography tokens, and transition tokens in :root, and scoping them via .theme-dark and .theme-light, the system ensures predictable styling and smooth animations. Developers can replicate this approach by:
- Defining a comprehensive token set in :root
- Applying theme classes to sections
- Consuming tokens in components and interactive elements
- Using descendant selectors for theme-aware typography
- Leveraging transition tokens for consistent motion