# Accessibility Features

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
10. [Appendices](#appendices)

## Introduction
This document explains the accessibility features and inclusive design practices present in the portfolio website. It covers semantic HTML structure, ARIA attributes, keyboard navigation, focus management, screen reader compatibility, color contrast for light/dark themes, alternative text for images, and responsive design accessibility considerations. It also provides practical examples from the codebase, guidelines for maintaining accessibility standards, and testing approaches.

## Project Structure
The project consists of a single-page application built with:
- Semantic HTML markup for structure and navigation
- CSS custom properties for theme tokens and typography
- JavaScript for dynamic interactions (modals, forms, scroll reveal, navigation highlighting)
- SVG icons integrated directly into HTML for accessibility-friendly visuals

```mermaid
graph TB
HTML["index.html<br/>Structure + Semantics"] --> CSS["styles.css<br/>Themes + Focus + Contrast"]
HTML --> JS["script.js<br/>Interactions + Keyboard + Focus"]
CSS --> Themes["Theme Tokens<br/>Dark/Light"]
JS --> Modal["Contact Modal<br/>Keyboard + Focus"]
JS --> Form["Form Submission<br/>Validation + Feedback"]
JS --> Reveal["Scroll Reveal<br/>Intersection Observer"]
JS --> Nav["Nav Highlight<br/>Intersection Observer"]
```

**Diagram sources**
- [index.html:1-739](file://index.html#L1-L739)
- [script.js:1-243](file://script.js#L1-L243)
- [styles.css:1-1799](file://styles.css#L1-L1799)

**Section sources**
- [index.html:1-739](file://index.html#L1-L739)
- [script.js:1-243](file://script.js#L1-L243)
- [styles.css:1-1799](file://styles.css#L1-L1799)

## Core Components
- Semantic HTML structure with proper heading hierarchy and landmarks
- ARIA labels for icon-only social links
- Keyboard-accessible modal with Escape-to-close behavior
- Focus-visible indicators and focus management
- Color contrast compliant with theme tokens
- Alternative text for images across sections
- Responsive breakpoints designed for inclusive interaction

**Section sources**
- [index.html:31-68](file://index.html#L31-L68)
- [index.html:177-201](file://index.html#L177-L201)
- [index.html:660-707](file://index.html#L660-L707)
- [script.js:93-123](file://script.js#L93-L123)
- [styles.css:54-62](file://styles.css#L54-L62)
- [styles.css:1524-1530](file://styles.css#L1524-L1530)

## Architecture Overview
The accessibility architecture integrates HTML semantics, CSS focus styles, and JavaScript event handling to create an inclusive experience across devices and assistive technologies.

```mermaid
sequenceDiagram
participant U as "User"
participant H as "index.html"
participant J as "script.js"
participant C as "styles.css"
U->>H : Click "GET IN TOUCH"
H-->>J : Event listener attached to #btn-trigger-form
J->>J : openModal()
J->>H : Add class "active" to #contact-form-modal
J->>H : body.style.overflow = "hidden"
U->>H : Press Escape
H-->>J : keydown event listener
J->>J : closeModal() if active
J->>H : Remove class "active" and reset overflow
U->>H : Submit form
H-->>J : onsubmit handler
J->>J : Validate + animate + show success
J->>H : Reset form + hide success + close modal
```

**Diagram sources**
- [index.html:588](file://index.html#L588)
- [index.html:660-707](file://index.html#L660-L707)
- [script.js:93-123](file://script.js#L93-L123)
- [script.js:198-230](file://script.js#L198-L230)

## Detailed Component Analysis

### Semantic HTML and Heading Hierarchy
- The page uses a logical heading order: H1 for the hero title, H2 for section badges, H2 for section titles, and H3/H4 for content headings.
- Landmarks are implied via sectioning elements and navigation structure.
- Lists and links are structured semantically for screen readers and keyboard navigation.

Practical examples:
- Hero title H1: [index.html:75-76](file://index.html#L75-L76)
- Section titles H2: [index.html:172-173](file://index.html#L172-L173), [index.html:266-267](file://index.html#L266-L267), [index.html:339-340](file://index.html#L339-L340), [index.html:465-466](file://index.html#L465-L466), [index.html:582-583](file://index.html#L582-L583)
- Content headings H3/H4: [index.html:124-125](file://index.html#L124-L125), [index.html:131-132](file://index.html#L131-L132), [index.html:138-139](file://index.html#L138-L139)

**Section sources**
- [index.html:70-165](file://index.html#L70-L165)
- [index.html:167-259](file://index.html#L167-L259)
- [index.html:261-332](file://index.html#L261-L332)
- [index.html:334-457](file://index.html#L334-L457)
- [index.html:459-571](file://index.html#L459-L571)
- [index.html:573-658](file://index.html#L573-L658)

### ARIA Labels and Screen Reader Compatibility
- Icon-only social links include ARIA labels for screen reader announcements.
- SVG icons are embedded directly in HTML, enabling accessible text alternatives.

Examples:
- Social links with ARIA labels: [index.html:177-201](file://index.html#L177-L201)
- SVG icons embedded in buttons: [index.html:178-199](file://index.html#L178-L199), [index.html:274-280](file://index.html#L274-L280)

**Section sources**
- [index.html:177-201](file://index.html#L177-L201)
- [index.html:178-199](file://index.html#L178-L199)
- [index.html:274-280](file://index.html#L274-L280)

### Keyboard Navigation and Focus Management
- Focus styles are defined globally for keyboard users.
- Modal overlay captures focus and closes on Escape.
- Buttons and links are keyboard operable with visible focus indicators.

Key elements:
- Global focus styles: [styles.css:54-62](file://styles.css#L54-L62)
- Focus styles for form inputs: [styles.css:1524-1530](file://styles.css#L1524-L1530)
- Modal Escape handling: [script.js:118-123](file://script.js#L118-L123)
- Modal close button: [index.html:663](file://index.html#L663)

**Section sources**
- [styles.css:54-62](file://styles.css#L54-L62)
- [styles.css:1524-1530](file://styles.css#L1524-L1530)
- [script.js:118-123](file://script.js#L118-L123)
- [index.html:663](file://index.html#L663)

### Screen Reader Compatibility
- Headings and labels provide meaningful context.
- ARIA labels clarify icon-only links.
- Success messages are visually announced and styled for clarity.

Examples:
- ARIA labels for social links: [index.html:177-201](file://index.html#L177-L201)
- Success message styling: [index.html:702-704](file://index.html#L702-L704), [styles.css:1554-1566](file://styles.css#L1554-L1566)

**Section sources**
- [index.html:177-201](file://index.html#L177-L201)
- [index.html:702-704](file://index.html#L702-L704)
- [styles.css:1554-1566](file://styles.css#L1554-L1566)

### Color Contrast and Theming
- CSS custom properties define theme tokens for backgrounds, text, borders, and accents.
- Focus and hover states use theme-aware colors to maintain contrast.
- The design supports both light and dark themes with consistent contrast ratios.

Examples:
- Theme tokens: [styles.css:5-37](file://styles.css#L5-L37)
- Focus ring for inputs: [styles.css:1524-1530](file://styles.css#L1524-L1530)
- Hover states for buttons and cards: [styles.css:191-202](file://styles.css#L191-L202), [styles.css:830-834](file://styles.css#L830-L834)

**Section sources**
- [styles.css:5-37](file://styles.css#L5-L37)
- [styles.css:1524-1530](file://styles.css#L1524-L1530)
- [styles.css:191-202](file://styles.css#L191-L202)
- [styles.css:830-834](file://styles.css#L830-L834)

### Alternative Text Implementation
- All images include descriptive alt attributes.
- Decorative images are excluded from alternative text where appropriate.

Examples:
- Hero portrait: [index.html:111](file://index.html#L111)
- Project thumbnails: [index.html:122](file://index.html#L122), [index.html:129](file://index.html#L129), [index.html:136](file://index.html#L136)
- Skill logos: [index.html:358](file://index.html#L358), [index.html:384](file://index.html#L384), [index.html:393](file://index.html#L393), [index.html:441](file://index.html#L441), [index.html:448](file://index.html#L448)

**Section sources**
- [index.html:111](file://index.html#L111)
- [index.html:122](file://index.html#L122)
- [index.html:129](file://index.html#L129)
- [index.html:136](file://index.html#L136)
- [index.html:358](file://index.html#L358)
- [index.html:384](file://index.html#L384)
- [index.html:393](file://index.html#L393)
- [index.html:441](file://index.html#L441)
- [index.html:448](file://index.html#L448)

### Accessible Form Elements
- Form groups include labels associated with inputs.
- Inputs use required attributes for validation.
- Success feedback is styled for clarity and visibility.

Examples:
- Form structure: [index.html:673-705](file://index.html#L673-L705)
- Labels and inputs: [index.html:676](file://index.html#L676), [index.html:680](file://index.html#L680), [index.html:686](file://index.html#L686), [index.html:690](file://index.html#L690)
- Focus styles for inputs: [styles.css:1524-1530](file://styles.css#L1524-L1530)
- Success message: [index.html:702-704](file://index.html#L702-L704)

**Section sources**
- [index.html:673-705](file://index.html#L673-L705)
- [index.html:676](file://index.html#L676)
- [index.html:680](file://index.html#L680)
- [index.html:686](file://index.html#L686)
- [index.html:690](file://index.html#L690)
- [styles.css:1524-1530](file://styles.css#L1524-L1530)
- [index.html:702-704](file://index.html#L702-L704)

### Accessible Modal Dialog
- Modal overlay toggles visibility with JavaScript.
- Escape key closes the modal.
- Background scrolling is locked while modal is open.

Examples:
- Trigger button: [index.html:588](file://index.html#L588)
- Modal container: [index.html:661](file://index.html#L661)
- Close button: [index.html:663](file://index.html#L663)
- Open/close handlers: [script.js:98-116](file://script.js#L98-L116)
- Escape handler: [script.js:118-123](file://script.js#L118-L123)

**Section sources**
- [index.html:588](file://index.html#L588)
- [index.html:661](file://index.html#L661)
- [index.html:663](file://index.html#L663)
- [script.js:98-116](file://script.js#L98-L116)
- [script.js:118-123](file://script.js#L118-L123)

### Interactive Components and Focus Behavior
- Buttons and links are keyboard operable.
- Hover/focus states are theme-aware and clearly indicated.
- SVG icons are included directly for accessibility.

Examples:
- Buttons: [index.html:80](file://index.html#L80), [index.html:90](file://index.html#L90), [index.html:588](file://index.html#L588)
- SVG icons: [index.html:59](file://index.html#L59), [index.html:180](file://index.html#L180), [index.html:276](file://index.html#L276)

**Section sources**
- [index.html:80](file://index.html#L80)
- [index.html:90](file://index.html#L90)
- [index.html:588](file://index.html#L588)
- [index.html:59](file://index.html#L59)
- [index.html:180](file://index.html#L180)
- [index.html:276](file://index.html#L276)

### Navigation Semantics and Keyboard Access
- Navigation links are structured as a list with anchor elements.
- Smooth scrolling and highlight-on-scroll are implemented with Intersection Observer.
- Keyboard navigation is supported via native anchor behavior.

Examples:
- Navigation list: [index.html:47-54](file://index.html#L47-L54)
- Smooth scroll handler: [script.js:179-196](file://script.js#L179-L196)
- Highlight observer: [script.js:152-176](file://script.js#L152-L176)

**Section sources**
- [index.html:47-54](file://index.html#L47-L54)
- [script.js:179-196](file://script.js#L179-L196)
- [script.js:152-176](file://script.js#L152-L176)

### Responsive Design Accessibility Considerations
- Breakpoints adjust layout for tablets and phones.
- Buttons stack vertically on small screens for easier touch interaction.
- Hidden elements on smaller screens preserve focus order and readability.

Examples:
- Tablet breakpoint: [styles.css:1610](file://styles.css#L1610)
- Small tablet breakpoint: [styles.css:1656](file://styles.css#L1656)
- Portrait mobile breakpoint: [styles.css:1772](file://styles.css#L1772)

**Section sources**
- [styles.css:1610](file://styles.css#L1610)
- [styles.css:1656](file://styles.css#L1656)
- [styles.css:1772](file://styles.css#L1772)

## Dependency Analysis
The accessibility features depend on coordinated interactions among HTML semantics, CSS focus styles, and JavaScript event handling.

```mermaid
graph LR
HTML["index.html<br/>Semantics + Markup"] --> JS["script.js<br/>Events + Interactions"]
HTML --> CSS["styles.css<br/>Styling + Focus"]
JS --> CSS
CSS --> HTML
```

**Diagram sources**
- [index.html:1-739](file://index.html#L1-L739)
- [script.js:1-243](file://script.js#L1-L243)
- [styles.css:1-1799](file://styles.css#L1-L1799)

**Section sources**
- [index.html:1-739](file://index.html#L1-L739)
- [script.js:1-243](file://script.js#L1-L243)
- [styles.css:1-1799](file://styles.css#L1-L1799)

## Performance Considerations
- Intersection Observer is used for scroll reveal and navigation highlighting, reducing layout thrashing.
- CSS transitions and transforms are hardware-accelerated where possible.
- SVG icons are embedded to avoid extra network requests.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common accessibility issues and resolutions:
- Focus not visible: Ensure focus styles are defined and not overridden by theme tokens.
  - Reference: [styles.css:54-62](file://styles.css#L54-L62), [styles.css:1524-1530](file://styles.css#L1524-L1530)
- Modal not closing on Escape: Verify keydown event listener is attached and modal active class is checked.
  - Reference: [script.js:118-123](file://script.js#L118-L123)
- Low color contrast: Adjust theme tokens or fallback colors to meet WCAG AA/AAA thresholds.
  - Reference: [styles.css:5-37](file://styles.css#L5-L37)
- Missing alternative text: Add descriptive alt attributes to all images.
  - Reference: [index.html:111](file://index.html#L111), [index.html:122](file://index.html#L122)
- Non-descriptive ARIA labels: Replace generic labels with meaningful text.
  - Reference: [index.html:177-201](file://index.html#L177-L201)

**Section sources**
- [styles.css:54-62](file://styles.css#L54-L62)
- [styles.css:1524-1530](file://styles.css#L1524-L1530)
- [script.js:118-123](file://script.js#L118-L123)
- [styles.css:5-37](file://styles.css#L5-L37)
- [index.html:111](file://index.html#L111)
- [index.html:122](file://index.html#L122)
- [index.html:177-201](file://index.html#L177-L201)

## Conclusion
The portfolio site demonstrates inclusive design through semantic HTML, robust keyboard navigation, ARIA labels, theme-aware focus styles, and accessible modal interactions. By leveraging CSS custom properties and Intersection Observer, it maintains performance while delivering a high-quality experience across devices and assistive technologies.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Testing Approaches and Tools
- Automated testing: Use axe-core or Lighthouse to scan for WCAG violations.
- Manual testing: Navigate with keyboard only, verify focus order, and test modals with Escape.
- Screen reader testing: Use NVDA, VoiceOver, or Narrator to verify ARIA labels and headings.
- Contrast checks: Validate color contrast ratios with tools like WebAIM Contrast Checker.

[No sources needed since this section provides general guidance]