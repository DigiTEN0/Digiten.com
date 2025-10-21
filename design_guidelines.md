# Design Guidelines: Digiten Roofing Agency Automated Onboarding

## Design Approach
**Reference-Based:** Drawing inspiration from Stripe's pricing pages (clean, trustworthy pricing display), Vercel's landing pages (modern tech aesthetic), and conversion-optimized agency sites. The design must convey professionalism and automation while building trust with roofing contractors.

## Color Palette

**Dark Mode Primary:**
- Background: 222 15% 8%
- Surface: 222 15% 12%
- Primary Brand: 210 100% 55% (Professional blue - trust and reliability)
- Accent: 142 71% 45% (Success green for CTAs and pricing)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%

**Light Mode Primary:**
- Background: 0 0% 100%
- Surface: 220 15% 97%
- Primary: 210 90% 48%
- Accent: 142 65% 42%

## Typography
- **Headings:** Inter (700-800 weight) - Clean, modern, professional
- **Body:** Inter (400-500 weight)
- **Pricing/Numbers:** Inter (600-700 weight) - Clear hierarchy for pricing
- **Sizes:** Hero (text-5xl to text-7xl), Section Headers (text-3xl to text-4xl), Body (text-base to text-lg)

## Layout System
**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-20 to py-24 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-6, gap-8, gap-12
- Container: max-w-7xl for full sections, max-w-4xl for forms/pricing

## Core Sections & Components

### 1. Hero Section (80vh)
- Bold headline emphasizing automation + zero-risk proposition
- Subheadline: "Build your roofing website in 3 steps - No commitment, no upfront cost"
- Primary CTA: "Start Building Your Site" (scroll to template selection)
- Trust indicators: "100+ Roofing Companies Trust Us" with small logos/badges
- Background: Subtle gradient or roofing imagery (professional crew, finished roof)

### 2. Social Proof Section (LOOX-style)
- Large testimonial grid (3-4 columns on desktop, masonry layout)
- Each testimonial card: Photo, company name, star rating, quote
- Real roofing contractor testimonials with before/after website metrics
- "100+ Happy Roofing Contractors" headline
- Rotating/scrolling testimonial carousel option

### 3. Template Selection
- Grid of 6-8 pre-designed templates (2-3 columns)
- Hover effects showing template details
- "Select Template" button on each card
- Selected state with checkmark and border highlight
- Templates named for roofing niches: "Modern Residential," "Commercial Pro," "Storm Damage Specialist"

### 4. Information Upload Section
- Clean form with modern inputs (dark mode compatible)
- Fields: Business Name, Phone, Email, Website Domain (with .com/.net dropdown)
- Logo upload: Drag-and-drop zone with preview
- Conditional: If no logo uploaded, show "Need a logo? +$150" toggle switch
- Progress indicator showing "Step 2 of 3"

### 5. Pricing Calculator (Interactive)
- **Base Package Card:** $50/month - "Website Build & Hosting"
- **Upsells Grid (2-3 columns):**
  - Domain Registration: +$10/month (pre-selected, essential)
  - Maintenance & Updates: +$20/month (toggle switch)
  - SEO Optimization: +$15/month
  - Lead Generation Forms: +$10/month
  - Google Business Integration: +$15/month
- **Total Calculator:** Large, prominent display updating in real-time
- **One-time Add-ons:** Logo Design $150 (if no logo uploaded)
- Explanation text: "Cancel anytime • No setup fees • Risk-free guarantee"

### 6. Order Summary & Submit
- Review panel showing all selections
- Template preview thumbnail
- Itemized pricing breakdown
- Bold "Submit Request" CTA
- Risk-free guarantee: "If you don't love the design, you pay nothing"
- Timeline: "Receive your design in 2-3 business days"

### 7. Admin Dashboard (Protected)
- Clean data table showing all submissions
- Columns: Date, Business Name, Template, Monthly Total, Status
- Filter/search functionality
- Status badges: Pending, Design Sent, Approved, Active
- Click to view full submission details

## Navigation
- Sticky header with Digiten logo (left), simple nav links (right)
- "Login" link in header (admin access)
- Mobile: Hamburger menu

## Footer
- Digiten logo
- Quick links: How It Works, Templates, Pricing, Contact
- Trust badges: "No Risk Guarantee," "100+ Sites Built"
- Copyright and legal links

## Component Library

**Cards:** Rounded corners (rounded-xl), subtle shadows, hover lift effects on templates
**Buttons:** 
- Primary: Accent green, medium size (px-6 py-3), rounded-lg
- Secondary: Outline with primary color, transparent background
- On images: Blurred background (backdrop-blur-sm)
**Inputs:** Dark mode compatible, focus rings in primary color, placeholder text in text-secondary
**Toggles/Switches:** Modern iOS-style switches for upsells
**Progress Indicators:** Step circles with connecting lines
**Price Display:** Large, bold numbers with smaller "/month" text

## Animations
- Minimal, professional animations only
- Smooth scrolling between sections
- Fade-in on scroll for testimonials (subtle)
- Price calculator updates with smooth number transitions
- Template cards: Gentle hover scale (1.02) and shadow increase

## Images
- **Hero Background:** Professional roofing crew or beautiful finished roof (overlay with dark gradient for text readability)
- **Testimonial Section:** Real contractor headshots (if available, otherwise professional avatars)
- **Template Previews:** Screenshot mockups of actual website templates
- **Trust Badges:** Small logo grid of "As Seen On" or partner badges (optional)

**Image Strategy:** Use sparingly but impactfully - hero establishes credibility, template previews show value, testimonial photos build trust.