# SEBS Labs responsive review

Local changes only. Open [the comparison gallery](index.html) in a browser. The working copy already included footer styling, the location icon and a chatbot gutter adjustment. The baseline includes those changes. No SEO, verification, tracking, deployment, payment or publishing configuration was edited.

## Findings and changes

| Source | Finding and local update |
| --- | --- |
| src/app/globals.css | Fixed phone gutters and generous stacked section spacing consumed reading space. Fluid gutter, section, card and heading tokens now serve phone layouts. Added touch handling and focus scroll clearance. |
| src/styles/enterprise.css | Hero buttons had unequal widths and the logo strip had excess surrounding space. Equal width actions wrap as a pair, the title balances across lines and logos scale within the carousel. The menu now covers compact tablets and scrolls inside short viewports. |
| src/components/layout/EnterpriseNav.tsx | Background scrolling and keyboard escape from the open menu were possible. Added root scroll lock via CSS, focus cycling, a dismissible backdrop and automatic close on desktop resize. Existing routes and CTA retained. |
| src/styles/site-footer.css | The social row could run out of space and narrow badge text wrapped awkwardly. Two navigation columns, 44px legal and navigation targets, centered contact details, proportional wordmark, 3 by 2 social grid when needed and reserved safe-area space. Tablet layout pairs the navigation and contact groups. |
| src/components/sections/SiteFooter.tsx | Retained the pre-existing location icon and contact markup. No new profile URL was supplied for TikTok. |
| src/components/chatbot/ChatbotProvider.tsx | A fixed assistant could sit over controls during scroll. An IntersectionObserver monitors the dock area on compact and touch screens, including dynamically inserted controls and the social row. The closed launcher temporarily hides at conflicts and reappears after scrolling clear. |
| src/components/chatbot/ChatbotPanel.tsx and chatbot.css | Larger controls, 54px launcher, safe-area padding, landscape focus containment and full-screen chat on short displays. Kept visualViewport keyboard tracking and added compact layout rules for reduced panel height. |
| src/app/about/AboutContent.tsx | Adjusted Next Image sizes for phone and tablet portrait columns. Preserved the square portraits and desktop image settings. |
| src/app/services/services.css | Stacked related links, more comfortable FAQ targets, fluid comparison text. |
| src/styles/portfolio.css | Enlarged the coarse pointer slider hit area and contained horizontal scroll chaining. |
| src/components/insights/insights.css | Search and sort inherited small label text. Set compact input text to 16px to reduce focus zoom. |

Existing reduced-motion handling, smooth navigation, touch cursor suppression, desktop visuals, colors, fonts, chat backend, legal copy and consent logic retained. The mobile ambient footer animation is disabled. No new runtime dependencies.

## Local verification

- Production build, TypeScript, ESLint and automated tests passed. 72 tests passed. Four pre-existing unused-variable ESLint warnings in .github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs.
- Playwright ran against local production builds. 32 routes at widths 320, 360, 375, 390, 393, 414, 430, 480, 768, 820, 1024, 1280, 1440 and 1920px, plus 844 by 390 landscape in Chromium and WebKit. 480 combinations per engine. Home includes Portfolio. Coverage includes About, Contact, Services, 15 service details, Insights, 8 category pages, Careers and 3 policies. No published article detail pages. Excluded the development typography lab, APIs and unpublished placeholder.
- No document horizontal overflow detected. Geometry checks sampled headings, text, buttons, links, navigation, social rows and footer bounds. Intentional offscreen carousel slides, scrolling marquees and screen-reader-only content were excluded from the clipping heuristic. Rapid resizing in WebKit flagged a transient 1280px wordmark measurement. A separate settled 1280px pass on all 32 routes found no clipping.
- Chromium interaction checks covered menu lock and Escape, About and Contact navigation, cookie settings, Insights search and sort, portfolio details, chat open, mocked streaming response, reset and minimize. Tested a shortened viewport while composing. The final collision check covered social and legal rows at 320, 390, 768, 820 and 1024px.
- All 11 full-page Chromium desktop screenshot pairs at 1440px matched byte for byte under reduced motion. The gallery includes matching 390px mobile comparisons, the homepage hero and footer, plus the updated menu, chat and footer at four sizes. The fixed header can appear above scrolled content in viewport captures.
- The last change only extended the dock observer to include the inactive social placeholder. The full geometry sweep preceded that change. The affected interactions were rechecked separately.

## Review limits

Playwright WebKit on Windows approximates Safari. Physical iOS keyboard, notch, browser chrome and real touch gestures remain unverified. No live AI request, enquiry, newsletter signup or Cal.com booking was sent. External requests were blocked and optional cookies declined, so the TechBehemoths fallback link appears in the captures. TikTok remains an inactive icon. No guarantee of every intermediate scroll position, text zoom, animation frame or performance score. The floating button can pass over ordinary body text while scrolling. Review on hardware before release.

No commit, push or deployment. Awaiting visual approval.
