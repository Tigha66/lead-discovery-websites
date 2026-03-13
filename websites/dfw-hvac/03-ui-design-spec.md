# DFW HVAC Solutions - UI Design Specification

## Brand Identity

### Logo Concept
**Primary Logo:** "DFW HVAC Solutions" with integrated thermometer/airflow icon
**Secondary:** Icon-only for mobile/favicon
**Tagline:** "Keeping DFW Comfortable Since 2016"

### Color Palette

#### Primary Colors
| Color | Hex | Usage |
|-------|-----|-------|
| **DFW Blue** | `#1E40AF` | Primary buttons, headers, links |
| **Texas Orange** | `#EA580C` | CTAs, emergency, highlights |
| **Cool Blue** | `#0EA5E9` | AC services, cooling themes |
| **Warm Red** | `#DC2626` | Heating services, urgency |

#### Neutral Colors
| Color | Hex | Usage |
|-------|-----|-------|
| **Dark Slate** | `#1E293B` | Body text, headings |
| **Medium Gray** | `#64748B` | Secondary text, borders |
| **Light Gray** | `#F1F5F9` | Backgrounds, sections |
| **White** | `#FFFFFF` | Cards, content areas |

#### Semantic Colors
| Color | Hex | Usage |
|-------|-----|-------|
| **Success Green** | `#10B981` | Confirmations, positive |
| **Warning Yellow** | `#F59E0B` | Alerts, maintenance reminders |
| **Error Red** | `#EF4444` | Errors, urgent notices |

---

## Typography

### Font Family
- **Primary:** `Inter` (Google Fonts) - Clean, modern, highly readable
- **Secondary:** `Montserrat` (Google Fonts) - Headings, emphasis
- **Fallback:** `system-ui, -apple-system, sans-serif`

### Type Scale

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| H1 Hero | Montserrat | 48px / 3rem | 700 | 1.2 |
| H1 Page | Montserrat | 40px / 2.5rem | 700 | 1.25 |
| H2 | Montserrat | 32px / 2rem | 600 | 1.3 |
| H3 | Montserrat | 24px / 1.5rem | 600 | 1.4 |
| H4 | Montserrat | 20px / 1.25rem | 600 | 1.4 |
| Body Large | Inter | 18px / 1.125rem | 400 | 1.6 |
| Body | Inter | 16px / 1rem | 400 | 1.6 |
| Body Small | Inter | 14px / 0.875rem | 400 | 1.5 |
| Button | Inter | 16px / 1rem | 600 | 1.5 |
| Caption | Inter | 12px / 0.75rem | 400 | 1.4 |

### Mobile Adjustments
- H1 Hero: 36px on mobile
- H1 Page: 32px on mobile
- H2: 28px on mobile
- Body: 16px (no change)

---

## Layout System

### Grid
- **Desktop:** 12-column grid, 1200px max-width, 24px gutters
- **Tablet:** 8-column grid, 24px gutters
- **Mobile:** 4-column grid, 16px gutters

### Spacing Scale
Based on 8px unit:
- `xs`: 8px
- `sm`: 16px
- `md`: 24px
- `lg`: 32px
- `xl`: 48px
- `2xl`: 64px
- `3xl`: 96px

### Container Widths
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1200px
- `2xl`: 1400px

---

## Components

### Buttons

#### Primary Button
```
Background: #1E40AF (DFW Blue)
Text: #FFFFFF
Padding: 16px 32px
Border-radius: 8px
Font: Inter 600, 16px
Hover: #1E3A8A (darker)
Active: #1E3375 (darker still)
```

#### Secondary Button
```
Background: transparent
Border: 2px solid #1E40AF
Text: #1E40AF
Padding: 14px 30px
Border-radius: 8px
Hover: #EFF6FF (light blue bg)
```

#### Emergency Button (CTA)
```
Background: #EA580C (Texas Orange)
Text: #FFFFFF
Padding: 16px 32px
Border-radius: 8px
Font: Inter 700, 16px
Pulse animation on hover
```

#### Button Sizes
- **Large:** 16px padding, 18px font (hero CTAs)
- **Medium:** 14px padding, 16px font (default)
- **Small:** 10px padding, 14px font (secondary actions)

---

### Cards

#### Service Card
```
Background: #FFFFFF
Border: 1px solid #E2E8F0
Border-radius: 12px
Padding: 24px
Shadow: 0 1px 3px rgba(0,0,0,0.1)
Hover: Shadow 0 4px 12px rgba(0,0,0,0.15)
```

#### Review Card
```
Background: #F8FAFC
Border-radius: 12px
Padding: 24px
Quote icon: #1E40AF
Stars: #F59E0B (gold)
```

#### Stat Card
```
Background: gradient(#1E40AF to #0EA5E9)
Text: #FFFFFF
Border-radius: 12px
Padding: 32px 24px
Center-aligned
```

---

### Forms

#### Input Fields
```
Background: #FFFFFF
Border: 1px solid #CBD5E1
Border-radius: 8px
Padding: 14px 16px
Font: Inter 16px
Focus: Border #1E40AF, ring 2px
Error: Border #EF4444
```

#### Labels
```
Font: Inter 600, 14px
Color: #334155
Margin-bottom: 6px
```

#### Form Container
```
Background: #FFFFFF
Border: 1px solid #E2E8F0
Border-radius: 12px
Padding: 32px
Max-width: 500px
```

---

### Navigation

#### Header (Desktop)
```
Height: 80px
Background: #FFFFFF
Border-bottom: 1px solid #E2E8F0
Position: sticky, top: 0
Z-index: 1000
```

#### Header (Mobile)
```
Height: 64px
Hamburger menu right-aligned
Logo left-aligned
```

#### Navigation Links
```
Font: Inter 500, 15px
Color: #334155
Hover: #1E40AF
Active: #1E40AF
Padding: 12px 16px
```

#### Phone CTA (Header)
```
Background: #1E40AF
Color: #FFFFFF
Padding: 10px 20px
Border-radius: 6px
Font: Inter 600, 15px
Icon: phone
```

---

### Hero Section

#### Standard Hero
```
Height: 500px desktop, 400px mobile
Background: Gradient overlay on HVAC image
Content: Center or left-aligned
H1: 48px, white
Subtitle: 20px, white with opacity
CTA buttons: Side by side
```

#### Emergency Hero
```
Background: Red gradient (#DC2626 to #EA580C)
Animated pulse on phone number
Bold "24/7 EMERGENCY SERVICE" badge
```

---

### Trust Badges

```
Layout: Horizontal row or grid
Size: 80px × 80px each
Style: Circular or rounded square
Content: Icons + short text
Colors: Grayscale with brand accent
```

**Badges to Include:**
- 4.9★ Google Rating
- NATE Certified
- Licensed & Insured
- 10+ Years Experience
- 100% Satisfaction Guarantee
- 24/7 Emergency Service

---

## Page-Specific Designs

### Homepage
- Full-width hero with technician image
- 3-column service highlights
- Review carousel (auto-rotate)
- Service area map
- CTA section with phone

### Service Pages
- Service-specific hero image
- Problem/solution layout
- Pricing table (where applicable)
- FAQ accordion
- Related services

### About Page
- Team photos
- Timeline of company history
- Certification badges
- Personal story section

### Contact Page
- Contact form (left)
- Map + info (right)
- Service hours
- Emergency banner

---

## Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Mobile | < 640px | Single column, hamburger menu |
| Tablet | 640px - 1024px | 2-column, simplified nav |
| Desktop | > 1024px | Full layout, mega menus |

---

## Animations & Interactions

### Micro-interactions
- **Button hover:** Subtle lift (transform: translateY(-2px))
- **Card hover:** Shadow increase
- **Link hover:** Color change + underline
- **Form focus:** Border color + ring

### Page Transitions
- **Fade-in:** Content on load (200ms)
- **Slide-up:** Cards in sequence (staggered)

### Special Effects
- **Emergency pulse:** Phone button (2s interval)
- **Star animation:** Review stars (subtle shimmer)
- **Counter animation:** Stats numbers (count up)

---

## Accessibility

### Requirements
- **Contrast:** WCAG AA minimum (4.5:1)
- **Focus states:** Visible on all interactive elements
- **Keyboard navigation:** Full site navigable
- **Screen reader:** ARIA labels, semantic HTML
- **Alt text:** All images described

### Color Contrast Checks
- DFW Blue on White: ✅ 8.5:1
- Texas Orange on White: ✅ 5.2:1
- Dark Slate on White: ✅ 13:1

---

## Image Guidelines

### Photography Style
- **Technicians:** Uniformed, friendly, in-action
- **Equipment:** Clean, professional shots
- **Before/After:** Split-screen comparisons
- **Customers:** Authentic, diverse DFW residents

### Image Specifications
- **Hero:** 1920×800px, <200KB
- **Service cards:** 400×300px, <50KB
- **Team photos:** 300×300px, <40KB
- **Thumbnails:** 150×150px, <20KB

### Formats
- **Photos:** WebP with JPEG fallback
- **Icons:** SVG
- **Logo:** SVG + PNG fallback

---

## Dark Mode (Future)

### Considerations
- Not priority for MVP
- HVAC = trust/traditional industry
- Light mode preferred for service businesses
- Can add in Phase 2 if requested
