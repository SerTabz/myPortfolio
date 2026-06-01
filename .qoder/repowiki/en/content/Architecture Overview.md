# Architecture Overview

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

This portfolio website demonstrates a modern, vanilla frontend architecture built with pure HTML, CSS, and JavaScript without any build tools or frameworks. The design follows progressive enhancement principles, utilizing semantic HTML structure, CSS custom properties for theming, and native browser APIs for interactive functionality.

The website serves as a professional showcase for RJ Taborada's design portfolio, featuring six distinct sections: Hero, About, Experience, Skills, Featured Work, and Contact. The architecture emphasizes simplicity, performance, and maintainability while delivering sophisticated user experiences through carefully crafted animations and interactions.

## Project Structure

The project maintains a minimalist file structure designed for maximum portability and simplicity:

```mermaid
graph TB
subgraph "Portfolio Website Structure"
Root[index.html<br/>Main HTML Document]
CSS[styles.css<br/>Global Styling System]
JS[script.js<br/>Interactive JavaScript]
subgraph "Assets Directory"
Assets[assets/]
Portrait[alex_portrait.png<br/>Hero Image]
Projects[project_*.png<br/>Work Examples]
Logos[logo/*.png<br/>Skill Icons]
SVGs[Laravel.svg<br/>OpenAI.svg<br/>Other SVGs]
end
Root --> CSS
Root --> JS
Root --> Assets
Assets --> Portrait
Assets --> Projects
Assets --> Logos
Assets --> SVGs
end
```

**Diagram sources**
- [index.html:1-694](file://index.html#L1-L694)
- [styles.css:1-1621](file://styles.css#L1-L1621)
- [script.js:1-243](file://script.js#L1-L243)

**Section sources**
- [index.html:1-694](file://index.html#L1-L694)
- [styles.css:1-1621](file://styles.css#L1-L1621)
- [script.js:1-243](file://script.js#L1-L243)

## Core Components

### HTML Structure Foundation

The HTML architecture is built around semantic sectioning and progressive enhancement:

- **Semantic Sections**: Six main sections (`#home`, `#about`, `#experience`, `#work`, `#skills`, `#contact`) provide clear content hierarchy
- **Navigation System**: Fixed header with animated scroll effects and active state highlighting
- **Content Organization**: Grid-based layouts with responsive breakpoints
- **Accessibility Features**: Proper ARIA labels, semantic markup, and keyboard navigation support

### CSS Custom Property System

The styling system utilizes a comprehensive CSS custom property architecture:

- **Theme Tokens**: Centralized color and typography variables in `:root`
- **Dark/Light Theming**: Complete theme switching through CSS variables
- **Responsive Units**: `clamp()` functions for fluid typography
- **Animation Variables**: Consistent timing functions and easing curves
- **Layout Constants**: Max-width, spacing, and transition values

### JavaScript Enhancement Layer

The JavaScript layer provides progressive enhancement:

- **Intersection Observer**: Scroll-triggered animations and navigation highlighting
- **Event-Driven Interactions**: Modal system, form handling, and drag interactions
- **Cross-Browser Compatibility**: Polyfill-free solutions with graceful degradation
- **Performance Optimized**: Debounced scroll handlers and efficient DOM manipulation

**Section sources**
- [index.html:30-120](file://index.html#L30-L120)
- [styles.css:5-37](file://styles.css#L5-L37)
- [script.js:1-243](file://script.js#L1-L243)

## Architecture Overview

The portfolio website implements a layered architecture with clear separation of concerns:

```mermaid
graph TB
subgraph "Presentation Layer"
HTML[HTML Structure<br/>Semantic Markup]
CSS[CSS Stylesheet<br/>Custom Properties]
end
subgraph "Behavior Layer"
JS[JavaScript Logic<br/>Event Handlers]
IO[Intersection Observer<br/>Scroll Effects]
Modal[Modal System<br/>Form Handling]
end
subgraph "Content Layer"
Sections[Six Content Sections<br/>Hero, About, Experience, Skills, Work, Contact]
Images[Static Assets<br/>PNG, SVG Images]
Icons[SVG Icons<br/>Social, UI Elements]
end
subgraph "Infrastructure"
Fonts[Google Fonts<br/>Outfit, Inter]
Browser[Native Browser APIs<br/>IntersectionObserver, Fetch]
end
HTML --> CSS
CSS --> JS
JS --> IO
JS --> Modal
HTML --> Sections
CSS --> Images
JS --> Icons
CSS --> Fonts
JS --> Browser
```

**Diagram sources**
- [index.html:14-22](file://index.html#L14-L22)
- [styles.css:5-37](file://styles.css#L5-L37)
- [script.js:125-176](file://script.js#L125-L176)

The architecture follows progressive enhancement principles where basic HTML content remains functional without JavaScript, while JavaScript enhances the experience through animations, interactions, and dynamic content loading.

## Detailed Component Analysis

### Navigation System Architecture

The navigation system demonstrates sophisticated state management and responsive design:

```mermaid
sequenceDiagram
participant User as User Interaction
participant Header as Header Element
participant Nav as Navigation Links
participant Observer as Intersection Observer
participant Modal as Contact Modal
User->>Header : Scroll Page
Header->>Header : Apply 'scrolled' class
Header->>Nav : Update active states
User->>Nav : Click Link
Nav->>Nav : Prevent Default Behavior
Nav->>Window : Scroll to Section
User->>Modal : Click Contact Button
Modal->>Modal : Open Modal with Animation
Modal->>Modal : Lock Background Scrolling
User->>Modal : Submit Form
Modal->>Modal : Show Success Feedback
Modal->>Modal : Close After Delay
```

**Diagram sources**
- [script.js:3-17](file://script.js#L3-L17)
- [script.js:152-196](file://script.js#L152-L196)
- [script.js:93-124](file://script.js#L93-L124)

The navigation system implements multiple sophisticated features:

- **Dynamic Header**: Blurs and shrinks on scroll with backdrop filter effects
- **Active State Management**: Real-time highlighting based on viewport intersection
- **Smooth Scrolling**: Cross-browser compatible scroll behavior
- **Modal System**: Non-blocking contact form with escape key support

### Image Comparison Slider Component

The slider component showcases advanced drag interaction handling:

```mermaid
flowchart TD
Start([User Interaction]) --> MouseDown["Mouse Down Event"]
Start --> TouchStart["Touch Start Event"]
MouseDown --> IsDragging{"Is Dragging?"}
TouchStart --> IsDragging
IsDragging --> |Yes| MouseMove["Mouse Move Event"]
IsDragging --> |Yes| TouchMove["Touch Move Event"]
MouseMove --> UpdatePosition["Update Slider Position"]
TouchMove --> UpdatePosition
UpdatePosition --> CalculatePercent["Calculate Percentage"]
CalculatePercent --> ApplyClipPath["Apply Clip Path Style"]
ApplyClipPath --> UpdateHandle["Update Handle Position"]
UpdateHandle --> MouseUp["Mouse Up Event"]
UpdateHandle --> TouchEnd["Touch End Event"]
MouseUp --> StopDragging["Stop Dragging"]
TouchEnd --> StopDragging
StopDragging --> End([Interaction Complete])
UpdatePosition --> PassiveCheck{"Passive Event?"}
PassiveCheck --> |No| PreventDefault["Prevent Default Behavior"]
PreventDefault --> UpdatePosition
```

**Diagram sources**
- [script.js:18-91](file://script.js#L18-L91)
- [styles.css:1033-1115](file://styles.css#L1033-L1115)

Key technical decisions include:

- **clip-path Technique**: Uses CSS clip-path for efficient image comparison rendering
- **Multi-Device Support**: Comprehensive mouse and touch event handling
- **Performance Optimization**: Efficient DOM manipulation and event delegation
- **Accessibility**: Keyboard navigation support and screen reader compatibility

### Theme System Architecture

The CSS custom property system enables seamless theme switching:

```mermaid
classDiagram
class ThemeSystem {
+darkThemeTokens : CSSVariables
+lightThemeTokens : CSSVariables
+fontVariables : CSSVariables
+layoutVariables : CSSVariables
+applyTheme(themeType) void
+switchTheme() void
+getVariable(property) string
}
class DarkTheme {
+bg-dark : #0B0B0B
+text-dark-primary : #FFFFFF
+accent-coral : #FF6B4A
+border-dark : rgba(255,255,255,0.08)
}
class LightTheme {
+bg-light : #FFFFFF
+text-light-primary : #111111
+accent-coral : #FF6B4A
+border-light : rgba(0,0,0,0.08)
}
class TypographySystem {
+font-headings : 'Outfit', sans-serif
+font-body : 'Inter', sans-serif
+responsiveTypography : clamp() functions
}
ThemeSystem --> DarkTheme
ThemeSystem --> LightTheme
ThemeSystem --> TypographySystem
```

**Diagram sources**
- [styles.css:5-37](file://styles.css#L5-L37)
- [styles.css:113-121](file://styles.css#L113-L121)

**Section sources**
- [script.js:18-91](file://script.js#L18-L91)
- [styles.css:5-37](file://styles.css#L5-L37)
- [script.js:93-124](file://script.js#L93-L124)

### Responsive Design Implementation

The responsive architecture uses a mobile-first approach with strategic breakpoints:

```mermaid
graph LR
subgraph "Mobile First Design"
Mobile[480px<br/>Portrait Mobile]
Tablet[768px<br/>Landscape Tablet]
Desktop[1024px<br/>Desktop]
end
subgraph "Grid System"
HeroGrid[Hero: 1 Column]
AboutGrid[About: 1 Column]
ExpGrid[Experience: 1 Column]
SkillsGrid[Skills: 3 Columns]
WorkGrid[Work: 1 Column]
ContactGrid[Contact: 1 Column]
end
Mobile --> HeroGrid
Tablet --> TabletGrid
Desktop --> DesktopGrid
subgraph "Component Adaptations"
HeroAdapt["Hero: Center Alignment"]
NavHide["Navigation: Hidden"]
ButtonFullWidth["Buttons: Full Width"]
SocialCenter["Social: Centered"]
end
```

**Diagram sources**
- [styles.css:1477-1599](file://styles.css#L1477-L1599)

**Section sources**
- [styles.css:1441-1599](file://styles.css#L1441-L1599)

## Dependency Analysis

The project maintains minimal external dependencies for optimal performance and reliability:

```mermaid
graph TB
subgraph "External Dependencies"
Fonts[Google Fonts API<br/>Outfit, Inter]
end
subgraph "Internal Dependencies"
HTML[index.html<br/>Structure & Content]
CSS[styles.css<br/>Styling System]
JS[script.js<br/>Interactive Logic]
end
subgraph "Browser APIs"
IO[IntersectionObserver<br/>Scroll Effects]
LocalStorage[LocalStorage<br/>Persistence]
History[History API<br/>Navigation]
end
subgraph "Static Assets"
PNG[Image Assets<br/>PNG Files]
SVG[Vector Graphics<br/>SVG Files]
Icons[Icon Sets<br/>Social Media]
end
Fonts --> CSS
HTML --> CSS
HTML --> JS
CSS --> PNG
CSS --> SVG
JS --> IO
JS --> LocalStorage
JS --> History
CSS --> Icons
```

**Diagram sources**
- [index.html:14-19](file://index.html#L14-L19)
- [script.js:125-176](file://script.js#L125-L176)

### Infrastructure Requirements

The deployment infrastructure requirements are minimal and cost-effective:

- **Static Hosting**: Any CDN or web server capable of serving static files
- **No Build Tools**: Direct deployment of HTML, CSS, and JavaScript files
- **Minimal Dependencies**: Only Google Fonts for typography
- **Zero Runtime Dependencies**: No server-side processing required

### Scalability Considerations

The architecture supports easy scaling for additional portfolio items:

- **Grid-Based Layouts**: CSS Grid automatically adapts to additional items
- **Component Reusability**: Consistent card and section patterns
- **Asset Management**: Organized asset structure for new images and logos
- **Theme System**: Easy addition of new color variants through CSS variables

**Section sources**
- [index.html:435-526](file://index.html#L435-L526)
- [styles.css:929-933](file://styles.css#L929-L933)

## Performance Considerations

The architecture prioritizes performance through several optimization strategies:

### Loading Optimization
- **Critical Rendering Path**: Essential CSS inline, non-critical CSS deferred
- **Font Loading**: Preconnect directives for Google Fonts
- **Image Optimization**: Efficient PNG/SVG asset usage
- **Lazy Loading**: Native browser lazy loading for images

### Runtime Performance
- **Efficient DOM Manipulation**: Minimal reflows and repaints
- **Event Delegation**: Single event listeners for multiple elements
- **Intersection Observer**: Hardware-accelerated scroll effects
- **CSS Animations**: GPU-accelerated transforms and opacity changes

### Memory Management
- **Observer Cleanup**: Proper cleanup of IntersectionObserver instances
- **Event Listener Management**: Efficient handler registration and removal
- **Modal State**: Proper cleanup when modals are closed

## Troubleshooting Guide

### Common Issues and Solutions

**Navigation Not Working**
- Verify IntersectionObserver support in target browser
- Check for console errors in JavaScript execution
- Ensure all section IDs match navigation links

**Images Not Loading**
- Verify asset paths are correct relative to index.html
- Check file extensions and case sensitivity
- Confirm image files are properly uploaded

**Animations Not Appearing**
- Test browser compatibility with CSS clip-path
- Verify IntersectionObserver availability
- Check for CSS variable conflicts

**Modal Issues**
- Ensure modal elements exist in DOM
- Verify event listener registration order
- Check for CSS z-index conflicts

**Section sources**
- [script.js:125-176](file://script.js#L125-L176)
- [styles.css:1033-1115](file://styles.css#L1033-L1115)

## Conclusion

This portfolio website demonstrates a mature approach to vanilla frontend development, showcasing how modern web technologies can be combined without frameworks to create sophisticated, performant, and maintainable applications. The architecture successfully balances aesthetic appeal with technical excellence through:

- **Progressive Enhancement**: Core functionality works without JavaScript
- **Performance Focus**: Optimized loading and runtime performance
- **Maintainable Code**: Clear separation of concerns and reusable patterns
- **Scalable Design**: Flexible architecture for future growth
- **Accessibility Compliance**: Semantic markup and keyboard navigation support

The implementation serves as an excellent example of how to leverage native browser capabilities and modern CSS features to create compelling user experiences while maintaining simplicity and performance.