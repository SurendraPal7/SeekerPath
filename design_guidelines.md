# Design Guidelines: Job Seeker Discovery & Guidance Portal

## Design Approach

**Hybrid Approach:** Material Design foundation with inspiration from WhatsApp (conversational familiarity), Duolingo (gamified progress), and LinkedIn (job discovery patterns).

**Core Principles:**
1. **Visual-First Communication** - Icons and imagery over text
2. **Large Touch Targets** - Minimum 48px tap areas
3. **Progressive Disclosure** - One step at a time, no overwhelming screens
4. **Familiar Patterns** - Use UI conventions from popular Indian apps
5. **Confidence Building** - Clear progress indicators and encouraging feedback

---

## Typography

**Font Family:** Inter (Google Fonts) - excellent readability at all sizes
- **Headlines:** 24px-32px, Semi-Bold (600)
- **Section Titles:** 20px, Medium (500)
- **Body Text:** 16px-18px, Regular (400) - larger than typical for readability
- **Button Text:** 16px, Medium (500)
- **Helper Text:** 14px, Regular (400)

**Language Consideration:** Support for Hindi and regional languages with appropriate fallback fonts

---

## Layout System

**Spacing Scale:** Tailwind units of **4, 6, 8, 12, 16** (e.g., p-4, gap-6, mb-8, py-12, px-16)

**Container Widths:**
- Mobile: Full width with px-4 padding
- Desktop: max-w-6xl centered for main content, max-w-4xl for forms/conversations

**Grid Patterns:**
- Conversational sections: Single column, full width
- Job cards: 1 column mobile, 2 columns tablet, 3 columns desktop
- Role discovery: 2 columns mobile, 3-4 columns desktop

---

## Component Library

### Navigation
**Top Bar:** 
- Persistent back button (left), progress indicator (center), menu/profile (right)
- Height: h-16 with drop shadow
- Always visible, no scroll-away behavior

### Conversational Interface
**Chat-Style Cards:**
- System messages: Left-aligned, rounded corners, with icon avatar
- User responses: Right-aligned as selected chips/buttons
- Input area: Bottom-fixed with large tap targets
- Each question on separate screen/card for focus

### Profile Building Cards
**Question Cards:**
- Large icon at top (96px) representing the question category
- Clear question text (20px)
- Visual answer options as large cards/buttons (h-20 minimum)
- Skip option always visible but subtle

### Role Discovery Cards
**Role Cards:**
- Large illustrative icon (80px) at top
- Role title (20px bold)
- 2-3 key match reasons with checkmark icons
- Single prominent "Learn More" button
- Salary range badge at top-right

### Learning Roadmap
**Step Cards:**
- Numbered circle indicator (left)
- Step title and description
- Progress indicator (0%, 50%, 100%)
- Unlock/complete states with visual feedback
- Connecting lines between steps (vertical timeline)

### Job Listings
**Job Cards:**
- Company logo placeholder (left, 64px)
- Job title (18px bold)
- Company name, location with icons
- Salary range badge
- Key skills as small chips (max 3 visible)
- "Apply Now" button (full width on mobile)

### Buttons
**Primary Actions:** 
- h-12 on mobile, h-14 on desktop
- Full rounded (rounded-full)
- Bold text with right arrow icon

**Secondary Actions:**
- Outlined style, same heights
- No background, border only

**Button on Images:**
- Backdrop blur effect on background
- Semi-transparent background with blur
- No hover/active states needed (component handles this)

### Progress Indicators
**Multi-Step Progress:**
- Horizontal dot indicators for short flows (3-5 steps)
- Vertical timeline with checkmarks for longer journeys
- Percentage completion bar at top for overall profile completion

### Input Fields
**Text Inputs:**
- h-14 minimum height
- Large 16px placeholder text
- Clear icon on right when populated
- Bottom border highlight on focus

**Selection Controls:**
- Large checkbox/radio (24px minimum)
- Touch-friendly spacing between options (gap-4)
- Visual confirmation (color + checkmark)

---

## Images

### Hero Section
**Profile Building Entry:**
- Warm, friendly illustration (not photo) showing diverse Indian workers
- Placement: Top of homepage, 60vh height
- Purpose: Build trust and relatability
- Style: Simple, colorful illustrations (not overwhelming)

### Role Cards
- Icon-based illustrations for each role category
- Consistent style across all roles
- Placement: Top of each role discovery card
- 80x80px standard size

### Empty States
- Encouraging illustrations for "No jobs yet" or "Complete your profile"
- Centered, max-w-sm

### Success States
- Celebratory illustrations for profile completion, roadmap milestones
- Modal overlays with 200x200px illustration

---

## Accessibility & Low-Literacy Features

- **Icon Labels:** Every icon paired with text label
- **Color Independence:** Never rely on color alone (use icons + text)
- **High Contrast:** Minimum WCAG AA standard
- **Large Tap Targets:** 48px minimum, 56px preferred
- **Voice Input:** Microphone icon always visible on text inputs
- **Regional Language Toggle:** Prominent in top navigation
- **Simple Language:** Grade 6 reading level maximum

---

## Mobile-First Considerations

- **Bottom Navigation:** Primary actions stick to bottom (safe area aware)
- **Thumb Zone:** Most important actions in bottom 2/3 of screen
- **Vertical Scrolling:** Natural, single-column flows
- **Swipe Gestures:** Card swipes for dismissing/advancing (optional for next phase)

---

## Animations

**Minimal & Purposeful:**
- Page transitions: Simple slide or fade (200ms)
- Success feedback: Checkmark animation or confetti burst
- Progress updates: Smooth bar filling
- No decorative animations that slow interaction

---

## Section Structure (Homepage)

1. **Hero Section** - Welcome illustration + "Start Your Journey" CTA
2. **How It Works** - 3-card grid with icons explaining the process
3. **Popular Roles** - Scrollable horizontal cards showing top job categories
4. **Success Stories** - 2-column testimonials with photos
5. **CTA Section** - Large "Begin Profile" button with supporting text