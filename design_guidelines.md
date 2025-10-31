# eFootball Competition Analyzer - Design Guidelines

## Design Approach

**Selected Approach:** Hybrid Design System with Gaming Personality
- Foundation: Material Design principles for data-dense analytics components
- Enhancement: Gaming-inspired UI elements and energetic interaction patterns
- Reference: Linear's clean data presentation + Notion's information hierarchy + gaming dashboard aesthetics (EA Sports, FUT companion apps)

## Typography System

**Font Families:**
- Primary: "Inter" (via Google Fonts) - for all data, stats, and body text
- Display: "Rajdhana" or "Barlow" (via Google Fonts) - for headers, match titles, bold statements

**Hierarchy:**
- Hero Numbers (stats): Display font, 4xl to 6xl, font-bold
- Section Headers: Display font, 2xl to 3xl, font-semibold, uppercase tracking-wide
- Match Titles: Display font, xl, font-medium
- Body Text: Primary font, base, font-normal
- Data Labels: Primary font, sm, font-medium, uppercase tracking-wider
- Small Stats: Primary font, xs, font-medium

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2 (within stat cards)
- Standard spacing: p-4, gap-4 (component padding)
- Section spacing: p-6, p-8 (card containers)
- Page margins: p-12, p-16 (desktop layouts)

**Grid System:**
- Dashboard: 12-column grid for flexible stat card placement
- Match Cards: 2-3 columns on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Stat Panels: 4-column grid for quick metrics (grid-cols-2 lg:grid-cols-4)
- Charts: Full-width or 2-column layouts depending on context

## Component Library

### Navigation
**Top Navigation Bar:**
- Fixed header with logo left, main navigation center, user profile right
- Height: h-16
- Navigation items: horizontal flex with gap-8
- Active state: bold with bottom border indicator (border-b-2)

**Sidebar (Optional Secondary Nav):**
- Fixed left sidebar for quick access to: Dashboard, Matches, Analytics, Profile
- Width: w-64, collapsible to w-16 on mobile
- Icon + label format with hover expansion

### Dashboard Components

**Stat Cards:**
- Compact cards displaying key metrics (goals/match, win rate, possession avg)
- Structure: Large number (3xl-4xl) + label below + trend indicator (↑↓)
- Size: min-h-32, padding p-6
- Border: border with subtle rounded corners (rounded-lg)

**Performance Charts:**
- Use Recharts or Chart.js libraries
- Line charts for trends over time (goals, possession, passing accuracy)
- Bar charts for match comparisons
- Radar/spider charts for player attribute analysis
- Container: rounded-xl with p-6, shadow-lg
- Height: h-64 to h-80 for standard charts

**Match History Cards:**
- Horizontal layout: Date | Opponent | Score | Key Stats
- Expandable accordion for detailed breakdown
- Size: min-h-24, hover elevation effect
- Border-left accent (border-l-4) for win/loss/draw indication

**Insight Panels:**
- Prominent callout boxes with personalized tips
- Icon left, heading + description, optional CTA button
- Background treatment with subtle patterns
- Padding: p-6, rounded-lg

### Forms

**Match Data Entry:**
- Multi-step form with progress indicator
- Input groups: rounded-lg containers with p-4
- Number inputs with increment/decrement buttons for stats
- Dropdown selects for opponent, formation, result
- Large touch targets (min-h-12) for mobile optimization
- Submit button: Full-width or prominent bottom-right placement

**Input Fields:**
- Height: h-12 for text/number inputs
- Rounded: rounded-md
- Focus: ring-2 for clear focus states
- Labels: font-medium, text-sm, mb-2

### Player Profile

**Profile Header:**
- Two-column layout: Left (avatar + username + rank), Right (career statistics grid)
- Avatar: Large circular (w-24 h-24 to w-32 h-32)
- Stats grid: 3-4 columns displaying total matches, goals, assists, win rate
- Background: Full-width banner section with subtle texture/pattern

**Achievement Badges:**
- Grid display (grid-cols-3 md:grid-cols-5)
- Circular or shield-shaped badges
- Size: w-16 h-16 to w-20 h-20
- Tooltip on hover showing achievement details

### Data Visualization

**Progress Indicators:**
- Circular progress rings for percentage stats (possession, passing accuracy)
- Linear progress bars for goals to target, matches played
- Thickness: stroke-width 6-8 for visibility

**Comparison Tables:**
- Clean table design with alternating row backgrounds
- Sticky headers for scrollable content
- Mobile: Card-based layout instead of traditional table

## Interaction Patterns

**Hover States:**
- Cards: Subtle elevation increase (shadow-md to shadow-lg)
- Buttons: Scale transform (hover:scale-105) for primary actions
- Stats: Highlight with pulse animation on hover

**Loading States:**
- Skeleton screens matching component layouts
- Shimmer effect for data-heavy sections
- Spinner for immediate actions

**Transitions:**
- Fast and purposeful: transition-all duration-200
- Chart animations: Smooth entry with 400-600ms delay
- Page transitions: Minimal, focus on content priority

## Page Layouts

### Dashboard (Home)
- Hero section: Large stat overview (Today's Highlights, Current Streak)
- Quick Stats Grid: 4-column metrics
- Recent Matches: 3 cards showing last games
- Performance Chart: Full-width trend visualization
- Insights Section: 2-3 personalized tip cards

### Match Detail View
- Match Header: Score, date, opponent (centered, large typography)
- Two-column stat comparison (You vs Opponent)
- Detailed breakdown: Tabs for Shots, Passing, Defense, Possession
- Timeline of key events (goals, cards, substitutions)

### Analytics Page
- Filter bar: Date range, match type selectors
- Multiple chart sections with headings
- Exportable data tables
- Comparison tools (select multiple matches to overlay charts)

## Images

**Profile & Team Logos:**
- Circular avatars for player profiles (w-12 h-12 to w-24 h-24)
- Small team/opponent logos in match cards (w-8 h-8)

**Background Elements:**
- Subtle football pitch patterns or grid overlays in dashboard sections
- Abstract geometric shapes in stat card backgrounds (low opacity)
- No large hero images - this is a utility application focused on data

## Accessibility

- Maintain WCAG AA contrast ratios for all text
- Keyboard navigation for all interactive elements
- ARIA labels for data visualizations and dynamic content
- Focus indicators: ring-2 with sufficient contrast
- Screen reader friendly stat announcements

## Mobile Optimization

- Stack columns to single column below md: breakpoint
- Larger touch targets (min 44x44px)
- Bottom navigation bar for primary actions on mobile
- Swipeable match cards
- Collapsible chart sections with expand/collapse controls