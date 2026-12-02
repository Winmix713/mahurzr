# WINMIX Historical Audit Engine
# Pair Explorer — Design Development Master Prompt

**Document type:** UI/UX Design & Front-End Enhancement Specification  
**Target component:** Párosítás-kereső (Home – Away)  
**Target release:** WINMIX Historical Audit Engine v2.0  
**Design objective:** Premium 10/10 visual quality, professional data presentation, responsive behavior and improved analytical usability  
**Implementation format:** Complete standalone HTML, CSS and JavaScript

---

# 1. Project objective

Redesign and improve the existing WINMIX Pair Explorer without losing its current functionality.

The existing application already provides a useful foundation:

- Home-team and away-team selectors.
- Home/away swap interaction.
- Three provider comparison columns: Tippmix, Tippmixpro and Spassino.
- Provider-specific match lists.
- Home/draw/away outcome distribution.
- Historical match statistics.
- Exact full-time scoreline frequency chips.
- Expandable match history.
- Segmented navigation for All, Matches and Statistics.
- Light and dark themes.
- Responsive card layout.
- Keyboard focus styling and reduced-motion support.

The objective is to transform this foundation into a polished, enterprise-grade historical football analytics interface.

This is not a request to create a different application or remove existing capabilities. Preserve the recognizable functionality while improving the design system, information hierarchy, data clarity, component structure and interaction quality.

**Core design philosophy:**

- Premium visual quality without unnecessary decoration.
- High information density without visual clutter.
- Clear distinction between historical data and sample data.
- Consistent visual language across all three providers.
- Precise numerical presentation.
- Responsive layouts that feel intentionally designed for every screen size.
- Analytical credibility rather than betting-oriented visual language.

---

# 2. Critical source-code findings and mandatory corrections

Before implementing the visual redesign, address the following issues in the existing source.

## 2.1 Fixed team list

Current implementation:

`const TEAMS = ["Hertha Berlin", "Hamburger SV", "FC Schalke 04", "1. FC Köln"];`

This creates a static selection system.

**Required improvement:**

- Populate selectors dynamically from the available historical dataset.
- Support an expanding team registry.
- Sort team names consistently.
- Prevent the same team from being selected as both home and away.
- Preserve the selected teams when switching views.
- Show a useful empty state when no teams are available.
- Do not display hardcoded teams as if they were discovered from imported data.

## 2.2 Synthetic match generation

Current implementation uses `seeded()` and `matchesFor()` to generate deterministic sample matches for most team combinations.

The current `REAL` array is returned for the Hertha Berlin–Hamburger SV pairing. The same array is currently reused for all three provider columns.

**Mandatory correction:**

- Never present generated sample matches as real historical records.
- Clearly separate real imported data, demonstration data and unavailable data.
- Display an unmistakable `DEMO DATA` indicator when demonstration data is active.
- Display the actual provider-specific source status.
- Never reuse one provider's historical records as another provider's independent dataset.
- Remove synthetic data from production analysis.
- If demo mode is retained, isolate it from the real statistical engine.

The interface must never imply that the three providers have independent historical coverage when their underlying records are identical.

## 2.3 Missing data and empty datasets

The existing statistics function divides by the number of matches without explicitly handling zero records.

**Required improvement:**

- Handle empty datasets safely.
- Display `N/A` when a metric cannot be calculated.
- Never display `NaN`, `Infinity` or misleading zero percentages.
- Distinguish zero performance from unavailable information.
- Display the actual analyzed sample size.

## 2.4 Provider independence

The three columns must represent independent data sources.

Every provider card should have its own:

- Source status.
- Match count.
- Historical coverage.
- Validation status.
- Statistical results.
- Empty state.

Do not infer that a provider has data simply because another provider has data.

## 2.5 Data presentation integrity

Every percentage must be accompanied by its numerator and denominator.

For example:

`65.00% · 13 / 20 matches`

Do not use a percentage without making its underlying sample size accessible.

The interface must remain descriptive. Do not introduce predictions, betting tips, expected outcomes or unsupported confidence indicators.

---

# 3. Global visual direction

## 3.1 Design concept

Create a premium analytical interface inspired by modern financial dashboards, professional sports data platforms and enterprise intelligence applications.

The visual direction should combine:

- Refined glass-inspired surfaces.
- Subtle depth and layered backgrounds.
- Carefully controlled shadows.
- High-quality typography.
- Precise data alignment.
- Restrained accent colors.
- Elegant component transitions.
- Consistent spacing and radii.

Avoid excessive gradients, neon effects, oversized decorative elements and unnecessary animations.

The interface should feel sophisticated, technical and trustworthy.

## 3.2 Design references

Use the following design principles as inspiration:

- Modern enterprise analytics dashboards.
- Premium fintech interfaces.
- Advanced data visualization platforms.
- Minimalist macOS-style surfaces.
- Refined dark-mode monitoring applications.

Do not copy another product's interface directly.

---

# 4. Design system

Build a reusable design system before modifying individual components.

## 4.1 Color palette

Use semantic design tokens.

### Light theme

```css
:root {
  --bg: #f3f5f8;
  --bg-secondary: #e9edf2;

  --surface: #ffffff;
  --surface-secondary: #f8fafc;
  --surface-elevated: #ffffff;

  --text-primary: #151d2b;
  --text-secondary: #596579;
  --text-muted: #8792a3;

  --border: #e3e8ef;
  --border-strong: #d3dae4;

  --accent: #496cf5;
  --accent-soft: rgba(73, 108, 245, 0.09);

  --success: #159b68;
  --success-soft: rgba(21, 155, 104, 0.10);

  --neutral: #788395;
  --neutral-soft: rgba(120, 131, 149, 0.10);

  --danger: #dc555b;
  --danger-soft: rgba(220, 85, 91, 0.10);

  --shadow-card:
    0 2px 6px rgba(20, 32, 52, 0.035),
    0 12px 32px rgba(20, 32, 52, 0.055);
}
```

### Dark theme

```css
[data-theme="dark"] {
  --bg: #0b1018;
  --bg-secondary: #101824;

  --surface: #141d2a;
  --surface-secondary: #192434;
  --surface-elevated: #1d293a;

  --text-primary: #edf2fa;
  --text-secondary: #aab6c8;
  --text-muted: #78869b;

  --border: rgba(255,255,255,0.075);
  --border-strong: rgba(255,255,255,0.13);

  --accent: #8196ff;
  --accent-soft: rgba(129,150,255,0.13);

  --success: #42cf96;
  --success-soft: rgba(66,207,150,0.12);

  --neutral: #a2aec0;
  --neutral-soft: rgba(162,174,192,0.10);

  --danger: #ff777d;
  --danger-soft: rgba(255,119,125,0.12);

  --shadow-card:
    0 2px 8px rgba(0,0,0,0.20),
    0 18px 40px rgba(0,0,0,0.24);
}
```

Keep the existing semantic distinction:

- Green: home victory.
- Neutral: draw.
- Red: away victory.
- Accent: selection, active controls and navigation.
- Muted: secondary information.

Do not use green, red or accent colors as purely decorative highlights.

## 4.2 Typography

Use:

- Inter for interface typography.
- JetBrains Mono for scores, counts, percentages and numerical values.

Preserve a high-quality system font fallback.

Recommended hierarchy:

| Element | Visual treatment |
|---|---|
| Main heading | 25–30 px, semibold/bold |
| Provider heading | 14–16 px, semibold |
| Primary KPI | 30–38 px, bold |
| KPI label | 12–14 px |
| Section heading | 13–15 px, semibold |
| Table header | 11–12 px, medium |
| Table content | 12–14 px |
| Metadata | 11–12 px |

Use tabular numerals for all statistical values.

Align numerical values consistently.

## 4.3 Spacing and radii

Use a consistent spacing scale:

- 4 px
- 8 px
- 12 px
- 16 px
- 20 px
- 24 px
- 32 px
- 40 px

Recommended radii:

- Small controls: 8–10 px.
- Inputs: 10–12 px.
- Inner panels: 14–16 px.
- Main cards: 18–22 px.
- Large containers: 22–26 px.

Avoid inconsistent border radii between visually related components.

---

# 5. Header redesign

## Existing component

The current header contains:

- Application title.
- Provider and match-count badge.
- Short explanatory text.
- Theme-switch button.

## Required redesign

Create a more sophisticated application header.

### Proposed structure

**Left side**

- WINMIX brand identifier.
- `HISTORICAL AUDIT ENGINE` eyebrow label.
- `Pair Explorer` main heading.
- Version indicator.
- Short descriptive subtitle.

**Right side**

- Dataset status.
- Theme toggle.
- Optional information/help control.

The header should establish a clear hierarchy between the application identity and the currently active analytical component.

### Status badge

Replace the generic badge with a context-aware status element.

Examples:

- `3 PROVIDERS`
- `30 VALID MATCHES`
- `DATA LOADED`
- `DEMO MODE`
- `NO DATA`

Only show values supported by the actual dataset.

Do not hardcode the provider or match counts.

### Visual requirements

- Refined typography.
- Consistent vertical alignment.
- Subtle bottom divider or surface separation.
- Clear mobile stacking.
- No oversized decorative logo.
- Accessible theme-switch control with a visible state.

---

# 6. Match selection panel redesign

## Existing component

The `.picker` section contains:

- Home-team selector.
- Swap button.
- Away-team selector.
- Selected pairing label.

This is the most important interactive control in the application.

## Proposed redesign

Transform the current selector into a premium **Matchup Selection Panel**.

### Structure

```text
MATCHUP CONFIGURATION

[ HOME TEAM                 ] [ SWAP ] [ AWAY TEAM                 ]

Selected pairing:
Hertha Berlin  vs  Hamburger SV

Historical coverage:
3 providers · 30 available records
```

The example values above are illustrative only.

### Home and away selectors

Improve the native-looking select controls with:

- Clear field labels.
- Consistent control heights.
- Custom dropdown indicators.
- Visible focus states.
- Strong contrast.
- Better spacing.
- Dynamic team options.
- Searchable selection if the dataset becomes large.

If the team list contains many entries, use a custom searchable dropdown rather than an extremely long native select.

### Swap control

The swap button should:

- Have a clear icon.
- Include a tooltip.
- Provide an accessible label.
- Animate subtly.
- Preserve the current selection state.
- Immediately refresh all provider results.

Avoid excessive rotation or spring animation.

### Selected matchup summary

Present the selected pairing in a distinct but restrained information area.

The selected pairing must be immediately identifiable without competing with the analytical cards below.

### Responsive behavior

Desktop:

- Home selector, swap control and away selector on one row.

Tablet:

- Maintain one row when there is sufficient width.
- Otherwise use a balanced two-row layout.

Mobile:

- Stack selectors vertically.
- Place swap control between or beside the selectors.
- Keep the selected pairing label visible.
- Ensure all controls remain at least 44 px high.

---

# 7. Provider comparison cards

## Existing component

Each provider is displayed in a `.shell` container with:

- Provider heading.
- Segmented navigation.
- Main statistics panel.
- Outcome distribution.
- Match history.
- Statistical table.
- Frequent scoreline chips.

This structure should be preserved but significantly refined.

## 7.1 Main provider card structure

Each provider card should contain:

**A. Provider header**

- Provider name.
- Provider identity.
- Dataset status.
- Valid match count.
- Optional validation indicator.

**B. Primary performance summary**

- Home win percentage.
- Number of valid matches.
- Average total goals.
- Clear historical-data label.

**C. Outcome distribution**

- Home wins.
- Draws.
- Away wins.
- Horizontal proportional distribution bar.

**D. Analytical content**

- Match history.
- Statistical table.

**E. Scoreline frequency**

- Most frequent exact FT scorelines.
- Number of occurrences.
- Interactive filtering.

### Card identity

Tippmix, Tippmixpro and Spassino must be easy to distinguish.

Use subtle provider identity accents or small textual identifiers.

Do not assign arbitrary brand colors or display unofficial provider logos without verified assets.

## 7.2 Card surface design

Improve the current `.shell` and `.panel` visual treatment.

Use:

- Layered surfaces.
- Fine border definition.
- Subtle top highlight.
- Balanced shadows.
- Controlled surface contrast.
- Consistent inner padding.

The outer card should visually group its content.

The inner panel should remain readable and should not look like a second unrelated card.

Avoid stacking multiple strong shadows.

## 7.3 Provider status indicators

Add clear data status labels:

- `AVAILABLE`
- `PARTIAL`
- `NO DATA`
- `DEMO DATA`
- `VALIDATION REQUIRED`

These labels must be driven by actual dataset state.

Do not use a green status indicator simply because a provider card exists.

---

# 8. Primary KPI redesign

The current primary KPI is the home victory percentage.

Retain this metric as the main visual statistic, but improve its context.

### Proposed presentation

```text
HOME WIN RATE

65.00%

13 wins / 20 matches

Historical sample
```

Use a prominent numerical value and smaller supporting information.

### Additional secondary metrics

Add compact metric blocks where the card has sufficient space:

- Draw percentage.
- Away win percentage.
- Average total goals.
- BTTS percentage.

Do not overload the primary KPI area.

Use a clear distinction between:

- Primary metric.
- Supporting metrics.
- Sample size.
- Metadata.

### Statistical labels

Replace ambiguous descriptions such as `nagyobb` and `kisebb` with explicit sample information.

For example:

`Sample size: 20 matches`

Do not label a sample as statistically reliable based only on an arbitrary number of matches.

---

# 9. Outcome distribution redesign

The existing segmented horizontal bar is a good foundation.

Improve its information presentation.

### Required layout

```text
MATCH OUTCOME DISTRIBUTION

Home win       Draw        Away win
65.0%          20.0%       15.0%

[ GREEN SEGMENT ][ NEUTRAL ][ RED SEGMENT ]

13 matches      4 matches  3 matches
```

Use a proportional bar with:

- Consistent segment height.
- Subtle rounded ends.
- Smooth but restrained transitions.
- Tooltips containing the exact match count.
- Accessible text description.

### Important

The three outcome percentages must add up to 100%, allowing for display rounding.

If no valid matches exist, show an empty-state component rather than an empty or misleading bar.

---

# 10. Segmented navigation redesign

## Existing component

The current segmented control has:

- All
- Matches
- Statistics

Preserve these three modes.

### Visual improvements

- Improve active-state contrast.
- Increase click targets.
- Use consistent typography.
- Refine the moving selection background.
- Add a clear focus indicator.
- Avoid excessive animation.

### Interaction improvements

Implement proper accessible tab behavior:

- `role="tablist"`
- `role="tab"`
- `aria-selected`
- Associated tab panels.
- Keyboard navigation using arrow keys.
- Correct focus handling.

The selected tab must be visually obvious in both themes.

### Mobile

The segmented control must remain usable in narrow cards.

If required, use a full-width three-segment layout.

Never allow the text labels to become clipped.

---

# 11. Match history table redesign

## Existing component

The current match table contains:

- Season
- Match number
- Time
- Half-time score
- Full-time score

The table uses horizontal scrolling and hides some columns on narrower cards.

## Required improvements

### Table hierarchy

Use a stronger distinction between:

- Header row.
- Match metadata.
- Half-time result.
- Full-time result.

The full-time score should have the strongest visual emphasis.

### Suggested structure

| Season | Match | Time | HT | FT |
|---|---:|---|---:|---:|
| 01 | 182 | 08:09 | 1–0 | 1–1 |
| 02 | 160 | 17:05 | 0–0 | 1–0 |

These are examples based on the existing presentation structure, not verified historical claims.

### Visual recommendations

- Compact but readable rows.
- Tabular numerical alignment.
- Subtle row separators.
- Restrained hover state.
- Clear score badges.
- Sticky headers where the scrolling container supports them.
- No excessive grid lines.

### Score styling

Use semantic score indicators:

- Home victory: green-tinted.
- Draw: neutral.
- Away victory: red-tinted.

Ensure that color does not become the only way to distinguish the outcome.

### Empty and missing values

Use an em dash for missing optional metadata.

If a required score is missing, the match must not be silently presented as a valid analyzed record.

### Expand/collapse

Improve the current `Show all matches` button.

Display:

- Visible row count.
- Total row count.
- Current expansion state.

Use a subtle chevron indicator.

Preserve the current expand/collapse functionality.

---

# 12. Statistical table redesign

The existing statistics table is valuable and should be retained.

Current metrics include:

- Meetings.
- Home win percentage.
- Draw percentage.
- Away win percentage.
- Average home goals.
- Average away goals.
- Average total goals.
- BTTS percentage.

### Visual improvements

Use three columns:

1. Metric.
2. Value.
3. Count / denominator.

Example:

| Metric | Value | Count |
|---|---:|---:|
| Home win | 65.00% | 13 / 20 |
| Draw | 20.00% | 4 / 20 |
| Away win | 15.00% | 3 / 20 |
| BTTS | 55.00% | 11 / 20 |
| Average total goals | 2.45 | 49 / 20 |

### Requirements

- Right-align numerical values.
- Use tabular numerals.
- Highlight the main metric without excessive color.
- Keep denominators visible.
- Use subtle row separators.
- Provide short explanations for metrics when needed.

### Optional enhancement

Add a small information tooltip beside complex metrics.

The tooltip should explain the formula, not make a prediction.

---

# 13. Scoreline frequency chips

## Existing component

The `.chips` area displays frequent FT scorelines as interactive chips.

This is a strong feature and should be retained.

### Improvements

- Create a clearer distinction between the most frequent scoreline and ordinary scorelines.
- Use consistent chip widths and heights.
- Align score values using monospace typography.
- Show frequency counts clearly.
- Improve selected state.
- Provide a visible clear-filter state.
- Ensure keyboard accessibility.

### Proposed visual treatment

```text
MOST FREQUENT FT SCORELINES

[ 1–1 ×4 ] [ 2–1 ×3 ] [ 1–0 ×2 ] [ 0–0 ×1 ]
```

The example values are illustrative.

### Interaction

Clicking a scoreline should continue to highlight matching historical records.

Also display:

- Number of matching records.
- Active filter state.
- Clear filter action.

The selection must remain synchronized with the match history.

Do not use the most frequent scoreline as a suggested future result.

---

# 14. Information architecture improvements

The existing All / Matches / Statistics tabs should remain.

Improve the content hierarchy within each mode.

## All

Display:

- Primary KPI.
- Outcome distribution.
- Match history.
- Statistics summary.
- Frequent scorelines.

## Matches

Prioritize:

- Complete match history.
- Match metadata.
- HT and FT scores.
- Expand/collapse interaction.

## Statistics

Prioritize:

- Outcome metrics.
- Goals.
- BTTS.
- Sample sizes.
- Metric definitions.

The mode switch must change the content emphasis without resetting the selected teams or losing scoreline filter state.

---

# 15. New premium analytical enhancements

These are recommended additions. They must use actual imported historical data and should not be populated with fabricated values.

## 15.1 Provider coverage summary

Add a compact summary above the provider cards.

Show:

- Number of providers with valid data.
- Total valid records.
- Total available seasons, if season metadata exists.
- Data coverage differences.

Do not calculate season coverage from match count alone.

## 15.2 Historical sample quality

Add a small data-quality indicator to each provider card.

Possible information:

- Valid matches.
- Excluded records.
- Missing optional metadata.
- Validation warnings.

The indicator must explain the actual data condition.

## 15.3 BTTS detail

Add a dedicated BTTS metric with:

- BTTS count.
- Total valid matches.
- Percentage.

If half-time BTTS is later added, display it separately from full-time BTTS.

Do not treat the logical relationship between HT BTTS and FT BTTS as predictive evidence.

## 15.4 Pair history source traceability

Where source metadata is available, allow a user to inspect:

- Provider.
- Source filename.
- Source season.
- Original match number.
- Original source row.

This creates a more credible and auditable Pair Explorer.

## 15.5 Comparison highlights

Optionally add a compact cross-provider comparison section.

It should identify differences in historical metrics, but only where providers have independent and comparable records.

Always display the sample size beside each provider's value.

Do not automatically rank providers based on a single percentage.

---

# 16. Responsive design specification

The current layout uses one, two and three-column CSS grid breakpoints.

Retain the general approach, but improve the behavior at intermediate widths.

## Desktop — 1200 px and above

- Three provider cards in one row.
- Balanced card widths.
- Full statistical tables.
- Comfortable whitespace.
- Match selection panel on one row.

## Laptop — 900–1199 px

- Two provider cards in the first row.
- Third provider card in the second row, or a carefully balanced alternative.
- Avoid cards becoming too narrow.
- Preserve important table columns where possible.

## Tablet — 600–899 px

- Two-column provider grid when space permits.
- Single-column layout when content becomes cramped.
- Keep the matchup selector easy to use.
- Ensure scoreline chips wrap naturally.

## Mobile — below 600 px

- One provider card per row.
- Full-width matchup selectors.
- Compact header.
- Clearly visible provider identity.
- Readable KPI numbers.
- Horizontal table scrolling.
- Wrapped scoreline chips.
- Touch-friendly controls.
- No horizontal page overflow.

### Mandatory mobile tests

Test at:

- 320 px
- 360 px
- 390 px
- 430 px
- 768 px
- 1024 px
- 1280 px
- 1440 px

The layout must not depend on a single desktop viewport.

---

# 17. Micro-interactions and motion

Use restrained, consistent animations.

Recommended:

- 150–220 ms for hover and focus transitions.
- 200–300 ms for segmented navigation.
- Subtle card hover elevation.
- Gentle scoreline selection transition.
- Smooth outcome-bar updates.
- Small swap-icon rotation.

Avoid:

- Large scale transformations.
- Constant pulsing.
- Excessive bounce effects.
- Long entrance animations.
- Animated effects that interfere with data reading.

Respect `prefers-reduced-motion`.

---

# 18. Accessibility and interaction quality

The redesigned component must support keyboard, mouse and touch input.

Requirements:

- All interactive controls must be keyboard accessible.
- Use visible focus indicators.
- Maintain appropriate text contrast.
- Add accessible names to icon-only buttons.
- Use semantic table markup.
- Use proper tab relationships.
- Provide accessible descriptions for outcome bars.
- Ensure touch targets are sufficiently large.
- Do not communicate status only through color.
- Keep focus visible after interactions.
- Avoid inaccessible hidden controls.

The application should remain usable with reduced motion enabled.

---

# 19. Code quality and implementation rules

The redesign must improve the source code, not just its appearance.

### CSS

- Use reusable CSS variables.
- Consolidate duplicate rules.
- Keep responsive breakpoints consistent.
- Avoid unnecessary specificity.
- Use logical properties where practical.
- Preserve dark/light theme compatibility.
- Prevent overflow and layout shifts.

### JavaScript

- Keep application state separate from rendering.
- Avoid unnecessary full-grid rerenders.
- Preserve selected provider and team state.
- Handle empty datasets.
- Prevent division by zero.
- Keep scoreline filtering synchronized.
- Avoid synthetic data entering real analysis.
- Ensure each provider uses its own dataset.
- Use safe rendering for imported data.

### HTML

- Use semantic sections.
- Improve labels and accessible descriptions.
- Maintain valid table structures.
- Use correct button types.
- Implement accessible tab panels.

### Dependencies

Prefer a self-contained implementation.

Do not introduce a large UI framework or external component library just to achieve the visual redesign.

If external fonts remain, provide robust system fallbacks.

---

# 20. Component-by-component implementation checklist

| Existing component | Required development |
|---|---|
| `.head` | Premium application header and improved status hierarchy |
| `.badge` | Dynamic dataset and provider status |
| `.icon-btn` | Refined icon controls, accessible states |
| `.picker` | Premium matchup configuration panel |
| `.field` | Improved team selectors and responsive labels |
| `.swap` | Refined swap interaction |
| `.now` | Dynamic matchup and coverage summary |
| `.grid` | Better provider layout across breakpoints |
| `.shell` | Premium provider card surface |
| `.top` | Clear provider identity and status |
| `.seg` | Accessible, refined segmented navigation |
| `.panel` | Better information grouping and spacing |
| `.hero` | Primary KPI hierarchy |
| `.kpi` | More readable metric presentation |
| `.dist` | Improved outcome distribution visualization |
| `.sec` | Consistent section hierarchy |
| `.tw` | Better table containment and scrolling |
| `table` | Improved typography, spacing and score emphasis |
| `.sp` | Refined result badges |
| `.more` | Better expansion interaction |
| `.foot` | Improved scoreline frequency section |
| `.chips` | Refined interactive scoreline filters |
| `.demo` | Clear and unmistakable demo-data state |

---

# 21. Final acceptance criteria

The redesign is complete only when all of the following conditions are satisfied.

## Visual quality

- The application has a consistent premium design language.
- Typography and numerical alignment are consistent.
- Cards have refined depth and surface treatment.
- The interface is visually balanced.
- Dark and light themes are equally polished.
- No component looks unfinished or disconnected.

## Content quality

- Provider names and statuses are clear.
- Every metric has an understandable meaning.
- Percentages have visible denominators.
- Missing data is not presented as zero.
- Demo data cannot be mistaken for real historical data.
- No unsupported predictive claims are introduced.

## Functionality

- Home and away selectors work.
- Swap works.
- All three provider cards remain functional.
- All / Matches / Statistics modes work.
- Match expansion works.
- Scoreline filtering works.
- Theme switching works.
- Provider-specific data remains independent.

## Responsive quality

- No horizontal page overflow.
- No clipped controls.
- No overlapping cards.
- No unreadable tables.
- Mobile interactions remain accessible.
- All tested viewport widths are usable.

## Technical quality

- No JavaScript console errors.
- No broken event handlers.
- No `NaN` or `Infinity` display.
- Empty datasets are handled correctly.
- Dynamic content is safely rendered.
- Existing useful functionality is preserved.

---

# 22. Final development instruction

Inspect the complete existing HTML source before modifying it.

Use the current application as the functional foundation.

Do not rebuild the interface as an unrelated dashboard. Do not remove the provider comparison, team selection, swap functionality, outcome distribution, match history, statistics, scoreline frequency chips or theme support.

Implement the redesign as a coherent system.

Prioritize the following order:

1. Correct data presentation and demo-data separation.
2. Improve the global visual hierarchy.
3. Redesign the matchup selection panel.
4. Redesign provider cards.
5. Improve KPI and statistical presentation.
6. Refine tables and scoreline interactions.
7. Improve responsive behavior.
8. Improve accessibility.
9. Refine micro-interactions.
10. Perform complete regression testing.

Deliver the complete, runnable HTML source — not partial snippets or a static mockup.

Include a short implementation report identifying:

- Preserved functionality.
- Corrected data-display issues.
- Visual improvements.
- Responsive improvements.
- Accessibility improvements.
- Remaining limitations.

**Final quality target:**

A premium, responsive and analytically credible WINMIX Pair Explorer that feels like a professional historical data intelligence tool.

The interface must be visually sophisticated, but accuracy, traceability and usability must always take priority over decoration.
