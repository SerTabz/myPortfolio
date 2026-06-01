# Interactive Features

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
This document explains the interactive features and JavaScript functionality powering the portfolio site. It focuses on:
- Dynamic header blur/shrink on scroll
- Navigation highlighting during scroll using Intersection Observer
- Scroll reveal animations with Intersection Observer
- Modal contact system with overlay, escape key support, and click-outside detection
- Event handling patterns, DOM manipulation strategies, and cross-browser compatibility
- Relationships with CSS animations and theme switching
- Performance optimization for scroll events and touch device support

## Project Structure
The interactive behavior is implemented through a small set of coordinated files:
- index.html: Markup for sections, navigation, and the modal overlay
- script.js: JavaScript logic for scroll effects, modal, Intersection Observer, and form submission
- styles.css: CSS animations, transitions, and theme tokens that drive the interactive states

```mermaid
graph TB
HTML["index.html<br/>Sections, Nav, Modal"] --> JS["script.js<br/>Scroll Effects, IO, Modal, Form"]
JS --> CSS["styles.css<br/>Animations, Themes, Transitions"]
HTML --> CSS
```

**Diagram sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

**Section sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

## Core Components
- Dynamic header scroll blur/shrink: Adds/removes a class on scroll to change padding and backdrop blur.
- Navigation highlight observer: Uses Intersection Observer to set active links based on viewport overlap.
- Scroll reveal animations: Uses Intersection Observer to animate elements into view with CSS transitions.
- Modal contact system: Overlay with open/close handlers, escape key, and click-outside detection.
- Smooth scrolling: Helper to scroll to anchor sections with a fixed offset.
- Image comparison slider: Drag-and-touch-enabled before/after comparison with clip-path updates.

**Section sources**
- [script.js:1-243](file://script.js#L1-L243)
- [styles.css:351-431](file://styles.css#L351-L431)
- [styles.css:156-169](file://styles.css#L156-L169)
- [styles.css:1252-1289](file://styles.css#L1252-L1289)
- [index.html:615-662](file://index.html#L615-L662)

## Architecture Overview
The interactive features are composed of:
- DOM observers: IntersectionObserver for scroll reveal and navigation highlighting
- Event listeners: Scroll, click, keydown, and form submit
- CSS-driven states: Classes toggled by JS to animate transitions and theme states
- Touch/mouse parity: Unified drag handling across mouse and touch devices

```mermaid
sequenceDiagram
participant U as "User"
participant H as "Header (DOM)"
participant S as "script.js"
participant O as "IntersectionObserver"
participant M as "Modal Overlay"
participant C as "Contact Form"
U->>S : Scroll
S->>H : Add/remove "scrolled" class
U->>O : Viewport movement
O-->>S : Entries intersecting
S->>S : Update active nav/link classes
U->>M : Click "GET IN TOUCH"
S->>M : Add "active" class and lock scroll
U->>M : Press Escape
S->>M : Remove "active" class and unlock scroll
U->>M : Click outside content
S->>M : Remove "active" class and unlock scroll
U->>C : Submit form
S->>C : Show success, reset, close modal
```

**Diagram sources**
- [script.js:1-243](file://script.js#L1-L243)
- [styles.css:361-363](file://styles.css#L361-L363)
- [styles.css:1269-1272](file://styles.css#L1269-L1272)
- [index.html:615-662](file://index.html#L615-L662)

## Detailed Component Analysis

### Dynamic Header Blur/Shrink on Scroll
Behavior:
- On scroll, adds a class to the header when the user scrolls past a threshold, reducing padding and enabling backdrop blur.
- Runs once on load to reflect initial scroll position.

Implementation highlights:
- Threshold-based toggle using scroll position
- Class manipulation for padding and backdrop blur
- Initial run to handle refresh scenarios

```mermaid
flowchart TD
Start(["Scroll Event"]) --> Check["Compare scrollY vs threshold"]
Check --> |Greater| AddClass["Add 'scrolled' class"]
Check --> |Less or equal| RemoveClass["Remove 'scrolled' class"]
AddClass --> End(["Done"])
RemoveClass --> End
```

**Diagram sources**
- [script.js:7-16](file://script.js#L7-L16)
- [styles.css:361-363](file://styles.css#L361-L363)

**Section sources**
- [script.js:3-16](file://script.js#L3-L16)
- [styles.css:351-376](file://styles.css#L351-L376)

### Navigation Highlighting During Scroll
Behavior:
- Observes sections to detect when they enter the viewport.
- Sets the active class on the corresponding navigation link based on intersection ratio.

Implementation highlights:
- IntersectionObserver configured with a threshold to mark a section as “active” when it occupies a certain portion of the viewport
- Updates active link by matching the section’s id to the link’s href

```mermaid
sequenceDiagram
participant IO as "IntersectionObserver"
participant S as "script.js"
participant N as "Nav Links"
IO-->>S : Entries with isIntersecting
S->>N : Remove active from all links
S->>N : Add active to matching link
```

**Diagram sources**
- [script.js:152-176](file://script.js#L152-L176)
- [styles.css:424-431](file://styles.css#L424-L431)

**Section sources**
- [script.js:152-176](file://script.js#L152-L176)
- [styles.css:402-431](file://styles.css#L402-L431)

### Scroll Reveal Animations with Intersection Observer
Behavior:
- Elements with a reveal class start hidden and animate into place when they enter the viewport.
- Timeline items stagger reveal with transition delays.

Implementation highlights:
- Observer configured with a threshold and root margin to trigger earlier
- Adds an active class to reveal elements and stops observing them to keep them visible
- Staggered delay per timeline item for a cascading effect

```mermaid
flowchart TD
Observe["Observe .reveal-element"] --> Entry["Entry becomes intersecting"]
Entry --> AddActive["Add 'active' class"]
AddActive --> Unobserve["Stop observing element"]
Unobserve --> Done["Remain revealed"]
```

**Diagram sources**
- [script.js:125-143](file://script.js#L125-L143)
- [script.js:145-150](file://script.js#L145-L150)
- [styles.css:160-169](file://styles.css#L160-L169)

**Section sources**
- [script.js:125-150](file://script.js#L125-L150)
- [styles.css:156-169](file://styles.css#L156-L169)

### Modal Contact System
Behavior:
- Opens the modal overlay and locks background scrolling
- Supports closing via close button, clicking outside the content, and pressing Escape
- Form submission simulates transmission with visual feedback and resets

Implementation highlights:
- Overlay visibility controlled by adding/removing an active class
- Body overflow locked/unlocked to prevent background scroll
- Escape key listener checks active state before closing
- Click-outside detection compares event target to overlay element
- Form submit handler disables inputs, animates button, shows success message, then resets and closes modal

```mermaid
sequenceDiagram
participant U as "User"
participant BTN as "#btn-trigger-form"
participant MOD as "#contact-form-modal"
participant CL as "#btn-close-modal"
participant FORM as "#contact-terminal-form"
U->>BTN : Click
BTN->>MOD : Add "active" class + lock scroll
U->>CL : Click
CL->>MOD : Remove "active" class + unlock scroll
U->>MOD : Click outside content
MOD->>MOD : Remove "active" class + unlock scroll
U->>U : Press Escape
U->>MOD : Close if active
U->>FORM : Submit
FORM->>FORM : Disable inputs, animate button
FORM->>FORM : Show success, reset, close modal
```

**Diagram sources**
- [script.js:93-124](file://script.js#L93-L124)
- [script.js:198-230](file://script.js#L198-L230)
- [styles.css:1252-1289](file://styles.css#L1252-L1289)

**Section sources**
- [script.js:93-124](file://script.js#L93-L124)
- [script.js:198-230](file://script.js#L198-L230)
- [styles.css:1252-1289](file://styles.css#L1252-L1289)
- [index.html:615-662](file://index.html#L615-L662)

### Smooth Scrolling to Anchors
Behavior:
- Prevents default navigation and smoothly scrolls to the target section with an offset to account for a fixed header.

Implementation highlights:
- Calculates offset based on sticky header height
- Uses scrollTo with smooth behavior for modern browsers
- Falls back to computed positions for older browser compatibility

**Section sources**
- [script.js:178-196](file://script.js#L178-L196)

### Image Comparison Slider (Drag and Touch)
Behavior:
- Draggable handle reveals a sliding “before/after” comparison using clip-path on the after-layer
- Supports both mouse and touch interactions with unified drag state

Implementation highlights:
- Tracks dragging state and clamps percentage between 0 and 100
- Updates clip-path and handle position on move
- Touch events configured with passive: false to allow preventDefault

```mermaid
flowchart TD
Start(["Pointer Down"]) --> Dragging["Set isDragging=true"]
Dragging --> Move["Pointer Move"]
Move --> |Dragging| Update["Compute % and update clip-path + handle"]
Update --> Release["Pointer Up"]
Release --> End(["Stop dragging"])
```

**Diagram sources**
- [script.js:18-91](file://script.js#L18-L91)
- [styles.css:1033-1115](file://styles.css#L1033-L1115)

**Section sources**
- [script.js:18-91](file://script.js#L18-L91)
- [styles.css:1033-1115](file://styles.css#L1033-L1115)

### Relationship with CSS Animations and Theme Switching
- Scroll reveal: Hidden by default with opacity/transform; active class triggers transition to visible
- Header scroll: Changes padding and backdrop blur via class toggle
- Modal overlay: Opacity and transform controlled by active class
- Theme switching: Sections apply theme-dark or theme-light classes; CSS variables switch colors and borders accordingly

**Section sources**
- [styles.css:156-169](file://styles.css#L156-L169)
- [styles.css:361-363](file://styles.css#L361-L363)
- [styles.css:1252-1289](file://styles.css#L1252-L1289)
- [styles.css:113-121](file://styles.css#L113-L121)

## Dependency Analysis
Key relationships:
- script.js depends on DOM elements defined in index.html and CSS classes defined in styles.css
- IntersectionObserver is used for scroll reveal and navigation highlighting
- Modal relies on overlay and content classes to animate and control visibility
- Smooth scrolling depends on section ids and nav link hrefs

```mermaid
graph LR
IDX["index.html"] --> JS["script.js"]
CSS["styles.css"] --> JS
JS --> CSS
JS --> IDX
```

**Diagram sources**
- [index.html](file://index.html)
- [script.js](file://script.js)
- [styles.css](file://styles.css)

**Section sources**
- [script.js:125-176](file://script.js#L125-L176)
- [script.js:93-124](file://script.js#L93-L124)
- [index.html](file://index.html)
- [styles.css](file://styles.css)

## Performance Considerations
- Debounce/throttle scroll events: The current implementation toggles a class on every scroll event. For heavy pages, consider throttling to reduce reflows.
- IntersectionObserver thresholds: Using a threshold of 0.1 for reveal and 0.35 for nav highlighting balances responsiveness and performance.
- Passive event listeners: Touchmove is configured as passive: false to allow preventDefault; ensure other handlers remain passive-friendly to avoid jank.
- Clip-path updates: The slider updates clip-path on every mousemove/touchmove. This is generally efficient, but avoid frequent layout-heavy properties if animating many sliders.
- Modal overlay: Adding/removing the active class toggles opacity and transform; these are GPU-friendly and suitable for frequent updates.
- CSS transitions: Using transform and opacity for animations ensures hardware acceleration.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Modal does not close on Escape:
  - Ensure the Escape key listener checks the overlay’s active state before closing.
  - Verify the listener is attached to the document and not removed prematurely.
- Click-outside detection fails:
  - Confirm the overlay click handler checks if the event target equals the overlay element.
  - Ensure the overlay content has pointer-events disabled so clicks pass through to the overlay.
- Scroll reveal not triggering:
  - Check that elements have the reveal-element class and are within the viewport bounds.
  - Adjust threshold/rootMargin if elements appear too early or too late.
- Navigation highlight not updating:
  - Verify section ids match nav link hrefs and that the observer is observing the correct elements.
- Smooth scrolling not accounting for header:
  - Confirm the offset calculation accounts for the fixed header height and adjust as needed.
- Touch drag not working:
  - Ensure passive: false is set for touchmove to allow preventDefault.
  - Verify isDragging state is toggled on touchstart and touchend.

**Section sources**
- [script.js:118-123](file://script.js#L118-L123)
- [script.js:111-116](file://script.js#L111-L116)
- [script.js:125-143](file://script.js#L125-L143)
- [script.js:152-176](file://script.js#L152-L176)
- [script.js:178-196](file://script.js#L178-L196)
- [script.js:80-85](file://script.js#L80-L85)

## Conclusion
The interactive features combine lightweight JavaScript with CSS-driven animations to deliver smooth, accessible experiences:
- Dynamic header blur/shrink responds to scroll with minimal overhead
- Intersection Observer powers scroll reveal and navigation highlighting efficiently
- The modal system is robust with keyboard and click-outside support
- The image comparison slider demonstrates unified mouse/touch handling
- CSS variables and theme classes enable easy theme switching and consistent animations

These patterns are straightforward to adapt and extend for similar projects, with clear separation of concerns between DOM manipulation, observation, and presentation.