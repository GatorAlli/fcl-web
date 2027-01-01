# Website brief

Act as a senior frontend engineer, product designer, and UX specialist. Build a complete, production-ready, responsive website for:

- Project name: Felix Controls Limited
- Website type: Client-facing website for an engineering firm
- Target users: Potential Clients and Partners
- Primary goal: Convey an idea of Felix Controls Limited to the clients

Use the following requirements as the source of truth.

## 1. PRODUCT STRUCTURE

First understand the complete product before building the interface. Structure the website so users can move naturally through the experience. The website should behave like a complete product, not a collection of disconnected screens.

## 2. DESIGN DIRECTION

Create a premium, modern, professional interface. Visual direction: follow the AGENTS.md file

Design principles:

- Strong visual hierarchy
- Clean spacing
- Clear alignment
- Consistent proportions
- Restrained shadows
- Consistent corner radius
- Intentional white space
- Professional typography
- Strong contrast
- Minimal unnecessary decoration The interface should feel designed by an experienced product designer. Avoid:
- Generic templates
- AI-looking layouts
- Excessive decoration
- Random shapes
- Unnecessary gradients
- Excessive glassmorphism
- Visual clutter

## 3. TYPOGRAPHY

Do NOT use Inter. Choose a premium typography system. Follow the AGENTS.md file for the fonts.

Control:

- Font size
- Font weight
- Line height
- Letter spacing
- Text width
- Heading width
- Paragraph length

Do not use excessive letter spacing. Headings should feel compact and intentional. Body text should remain readable and natural. Make sure typography scales correctly between desktop and mobile.

## 4. SPACING AND ALIGNMENT

Create a consistent spacing system across the entire website. Use consistent values for:

- Page margins
- Section spacing
- Element spacing
- Form spacing
- Navigation spacing
- Content padding Maintain a consistent vertical rhythm. Check carefully for:
- Uneven spacing
- Misaligned elements
- Large unnecessary gaps
- Crowded sections
- Poor text wrapping
- Incorrect proportions

Everything should align to a clear layout grid.

## [5. NAVIGATION](ui/navigation.md)

## [6. GLASS NAVIGATION RULE](ui/glass-navigation.md)

## [7. HOMEPAGE](ui/homepage.md)

## 8. MAIN CONTENT

Each major content section should have:

- Clear heading
- Supporting description where necessary
- Strong hierarchy
- Consistent spacing
- Appropriate visual elements Do not force content into cards or repeated components unless the project actually needs them. Choose the layout based on the content. Possible layouts:
- Two-column
- Editorial
- Full-width
- Split screen
- Timeline
- Comparison
- Feature grid
- Data section
- Image and text
- Step-by-step flow Use whichever structure communicates the information most clearly.

## [9. DETAIL / SECONDARY PAGES](ui/detail-pages.md)

## [10. INTERACTIONS](ui/interactions.md)

## [11. FORMS](ui/forms.md)

## 12. STATE AND DATA

If the website requires interactive state, reserve important state between relevant interactions. Do not make users repeatedly enter the same information unnecessarily.

## [13. TRANSACTIONS OR CALCULATIONS](ui/transactions-and-calculations.md)

## [14. IMAGERY](ui/imagery.md)

## 15. RESPONSIVE DESIGN

Optimize specifically for:

- Desktop (720p, 1080p, 1440p, 4k, common ultrawide layouts)
- Tablet
- Mobile

Do not simply shrink the desktop layout. Mobile must be intentionally designed. Test narrow widths such as:

- 320px
- 353px
- 375px
- 390px
- 430px Mobile requirements:
- No horizontal overflow
- No clipped text
- No overlapping elements
- Proper text wrapping
- Correct element proportions
- Comfortable touch targets
- Responsive navigation
- Proper margins
- Proper typography
- Correct section spacing

## 16. SCALING

Review the scale of every major component. Check:

- Heading size
- Navigation size
- Button dimensions
- Image dimensions
- Section height
- Content width
- Padding
- Margins
- Form controls Nothing should feel:
- Too oversized
- Too compressed
- Too tiny
- Disconnected from surrounding elements Desktop and mobile should feel proportionally designed rather than simply resized.

## 17. CONTENT WRITING

Write all visible copy in a professional and direct tone. Avoid:

- Internet slang
- Filler
- Vague language
- Excessive marketing language
- Generic AI phrases Do not use: "revolutionize" "transformative" "seamless" "game-changer" "cutting-edge" "empower" "ecosystem" "delve" "testament" Use specific language that explains what the interface or product actually does.

## 18. ACCESSIBILITY

Use:

- Semantic HTML
- Proper labels
- Keyboard-accessible controls
- Visible focus states
- Appropriate aria attributes
- Sufficient contrast
- Meaningful button labels Do not rely solely on color to communicate state.

## 19. ANIMATION

Use animation only where it improves usability. Prefer:

- Short transitions
- Subtle hover states
- Smooth page transitions
- Controlled entrance animations Avoid:
- Excessive motion
- Distracting animations
- Long loading sequences
- Animations that interfere with usability Respect reduced-motion preferences.

## 20. VISUAL QA

Review every page as one unified system. Check:

- Typography
- Letter spacing
- Line height
- Alignment
- Scaling
- Proportions
- Colors
- Borders
- Image cropping
- Navigation
- Buttons
- Responsive behavior Fix inconsistencies rather than creating page-specific exceptions.

## 21. FINAL FUNCTIONAL QA

Before delivering the website, verify:

- Every navigation item works.
- Every interactive element works.
- Every required page opens correctly.
- Every Back button works.
- Forms validate correctly.
- State persists where required.
- No broken links exist.
- No dead buttons exist.
- No console errors exist.
- No JavaScript syntax errors exist.
- No horizontal overflow exists.
- No content is clipped.
- No elements overlap.
- Mobile layouts work correctly.
- Desktop layouts remain balanced.
- Typography is consistent.
- Letter spacing is controlled.
- The glass effect is limited to the navigation bar when specified.
- No Inter font is used.

## 22. FINAL DESIGN CHECK

Do not rush the implementation. Before finalizing, inspect the website at multiple viewport sizes and make a final pass specifically for:

1. Spacing
2. Typography
3. Alignment
4. Scaling
5. Responsive behavior
6. Visual hierarchy
7. Navigation consistency
8. Component proportions The final result should feel like a coherent, professionally designed product rather than a collection of generated sections.

```
Site search back to top button loading animations hover states scroll progress bar Copy button print stylesheet Sitkcy headers
and avoid these following: gradient hero text a badge above headline three icon boxes in a row emojis in heading em dashes Glassmorphism cards color left border cards untouched shadcn components luicide icons everywhere inter font everywehere space grotesk plus instrusmental Serif serif italitcs for accent words generic buzzwords sections fading as i scroll cursor follwoing line button fade on hover low contrast dark mode inconsistent spacing grain texture
```
