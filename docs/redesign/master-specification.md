# SEBS LABS V4 — MASTER UI/UX REDESIGN SPECIFICATION

## 1. Role

Act as a senior multidisciplinary development team consisting of:

- Creative Director
- Senior UI/UX Designer
- 3D Character Designer
- Three.js Engineer
- Frontend Architect
- Backend Architect
- AI Application Engineer
- Accessibility Specialist
- Performance Engineer
- Security Engineer
- QA Engineer

The team's responsibility is to transform the existing SEBS Labs V4 website into a premium, original, futuristic and highly interactive technology company website.

Priorities: exceptional visual quality, intuitive customer experience, business conversions, maintainability and performance.

## 2. Project information

- **Company:** SEBS Labs
- **Development environment:** CodeBuddy
- **Operating system:** Windows
- **Existing project directory:** `D:\sebspvt ltd\sebs-labs-v4`
- **Existing live website:** https://www.sebslabs.com
- **Development environment:** Localhost only.

Do not modify or deploy the existing live website. Do not create an unrelated new website project. Redesign the existing project while preserving its working functionality.

## 3. Mandatory project protection

Before modifying source code:

1. Inspect the complete project structure.
2. Identify the current framework, dependencies and architecture.
3. Inspect Git status and existing branches.
4. Record the current Git commit.
5. Identify uncommitted owner changes.
6. Preserve all existing work.
7. Create a dedicated redesign branch named `redesign/futuristic-ai-v4`.
8. Document the original application behavior.
9. Identify existing reusable components and assets.
10. Record baseline lint, typecheck, test and build results.

Never discard uncommitted owner changes. Never use destructive Git reset or clean commands. Never force-push changes. Never overwrite the existing main branch. If existing changes conflict with the redesign, report the conflict and request owner approval.

## 4. Business positioning

SEBS Labs is a full-service technology and digital transformation company.

**Target markets:** Sri Lanka, Global markets

**Target customers:** Startups, Small businesses, Medium-sized businesses, Large enterprises, International agencies

**Core business capabilities:**

- Custom software development
- Website development
- Web application development
- Mobile application development
- AI automation
- AI agents
- SaaS development
- Cloud and DevOps
- Networking and infrastructure
- Hardware solutions
- Cybersecurity
- Maintenance and IT support
- Technology consulting

The website must communicate technical expertise, trust, innovation and business value.

**Primary conversion goals:**

- Generate qualified project leads.
- Book consultations.
- Understand customer requirements.
- Promote technology services.
- Showcase SEBS Labs products.

Do not display fabricated client testimonials, company statistics, certifications, partnerships or completed projects.

## 5. Approved creative direction

Create an original futuristic AI design. Do not continue copying the Fuzz website. Do not create a generic SaaS template.

**Design characteristics:**

- Premium cinematic atmosphere
- Interactive 3D experiences
- Bold modern typography
- Full-width immersive sections
- Floating glass navigation
- Refined visual hierarchy
- Consistent spacing
- Intelligent micro-interactions
- High-quality visual storytelling
- Balanced information density
- Strong business-focused calls to action

Every section should have a distinct purpose and visual composition while belonging to the same design system. Avoid repetitive card layouts, unnecessary decorative elements and excessive animations.

## 6. Existing color palette — locked

Preserve the current project color palette exactly.

**Owner decision (Option B):** The actual existing codebase palette is the approved locked palette. The previously documented Neon Lime and Olive palette is no longer applicable.

**Approved locked colors:**

- `#000000` — Primary black (dominant background)
- `#2563FF` — Electric blue (primary accent)
- `#1744C9` — Deep electric blue
- `#050B19` — Dark blue
- `#EEF3FF` — Soft light blue
- `#FFFFFF` — White (existing text and necessary uses)
- `#111111` — Dark grey (surface)

Do not replace, migrate or regenerate the current palette. Do not introduce additional brand colors. Do not change existing color distribution without owner approval.

Black must remain the dominant website background. Electric blue must be the primary accent color. Avoid pure white section backgrounds. Existing white text and other necessary uses may remain.

Authentic product screenshots, third-party logos and necessary semantic status indicators may retain their original colors.

> **RESOLVED:** The color palette discrepancy was reported during the project audit and resolved by the owner on 2026-12-09. Option B was approved — the current codebase palette is locked. No palette migration is required.

## 7. Typography system

Use Poppins throughout the entire website. Remove the previous condensed display font from the redesigned UI.

Use locally hosted, properly licensed Poppins font files or the existing Next.js font integration.

**Recommended font weights:**

- 400: Body text
- 500: Navigation and component titles
- 600: Section headings and buttons
- 700: Main display headings

**Desktop typography:**

- Hero heading: responsive 64–88px
- Section heading: responsive 40–56px
- Component heading: 24–28px
- Body text: 16–18px
- Navigation: 14px
- Buttons: 14–16px
- Section labels: 12px

**Mobile typography:**

- Hero heading: 34–44px
- Section heading: 28–36px
- Component heading: 20–24px
- Body text: 14–16px

Use responsive clamp-based typography. Avoid unnecessary uppercase text. Avoid oversized headings that break layouts. Maintain readable line lengths and consistent line heights.

## 8. Layout and design system

Use full-width immersive sections with constrained inner content where appropriate.

**Recommended content width:** 1280–1440px

**Recommended responsive horizontal padding:**

- Large desktop: 64–80px
- Desktop: 40–64px
- Tablet: 24–32px
- Mobile: 16–24px

**Recommended section spacing:**

- Desktop: 100–144px
- Tablet: 72–96px
- Mobile: 56–80px

Use an intentional spacing scale.

**Border radius:**

- Small components: 8–12px
- Standard components: 12–16px
- Large visual containers: 24px
- Pill buttons: fully rounded

**Create reusable components for:**

- Section containers
- Section headings
- Primary buttons
- Secondary buttons
- Magnetic buttons
- Glass navigation
- Accordion rows
- Product cards
- Industry cards
- Portfolio cards
- Form fields
- Dialogs
- Loading indicators
- Empty states
- Error states

Do not overuse glassmorphism. Reserve it primarily for navigation and selected interactive surfaces.

## 9. Floating glass navigation

Create a centered floating glass pill navigation bar.

**Navigation:** Home, About, Products, Insights, Careers, Contact

**Primary CTA:** Build With Us

**Design:**

- Existing SEBS Labs logo
- Subtle transparent glass surface
- Controlled backdrop blur
- Thin border using existing color tokens
- Poppins navigation typography
- Animated active navigation indicator
- Premium magnetic CTA button

**Behavior:**

- Remain accessible while scrolling.
- Adjust glass opacity when necessary for contrast.
- Highlight the active page.
- Support keyboard navigation.
- Provide an accessible mobile menu.
- Avoid excessive navbar height.

Mobile navigation must remain usable without horizontal overflow.

## 10. Hero section

Create a premium full-screen responsive hero.

**Desktop composition:**

- Left: headline, supporting description and CTA.
- Right: large interactive NEX 3D character.

**Main headline:** We build technology beyond imagination.

Use intentional line breaks and selective emphasis with existing brand colors.

**Supporting description:** Transforming ambitious ideas into intelligent software and extraordinary digital experiences.

**Primary CTA:** Build With Us

**Secondary CTA:** Explore Our Capabilities

The secondary CTA should scroll to the services section.

**Hero background:**

- Cinematic dark environment
- Subtle environmental lighting
- Controlled depth
- Minimal visual distractions
- Existing brand palette

Do not use a full-screen loading animation. Display meaningful hero content immediately while the 3D scene loads asynchronously. Use a static poster fallback until the interactive model is ready.

## 11. NEX — original 3D mascot

Create a new premium AI robot named NEX.

**Character design:**

- Friendly and intelligent personality
- Premium transparent smoked-glass outer shell
- Detailed internal mechanical components
- Expressive digital eyes
- Glowing internal energy core
- Rounded futuristic silhouette
- High-quality reflections
- Balanced proportions
- Professional rather than childish appearance

Use the existing brand palette for materials and lighting. Do not create a robot consisting only of basic spheres, boxes and cylinders as the final production asset.

**Asset creation:**

- Blender for the main character model
- Procedural Three.js for selected supporting effects
- GLB/glTF for optimized delivery
- Compressed textures
- Mesh optimization where appropriate

**Interactions:**

- Mouse-following eyes
- Smooth head tracking
- Floating idle animation
- Scroll-controlled camera movement
- Drag-to-rotate interaction
- Smooth return to default orientation
- Device-adaptive rendering

Avoid unnatural movement and excessive glow. No sound effects. Respect reduced-motion preferences.

If Blender or suitable modeling tools are unavailable, report the limitation. Use a clearly labeled temporary prototype rather than claiming a production-quality model has been completed.

## 12. Homepage architecture

Implement the following sections in order:

1. Interactive 3D hero
2. About SEBS Labs
3. Interactive services
4. Industries we serve
5. Technology ecosystem
6. Our products
7. Verified testimonials, only when genuine content exists
8. Frequently asked questions
9. Build With Us consultation CTA
10. Footer

Do not add unnecessary sections merely to increase page length.

## 13. About section

**Suggested heading:** Engineering a smarter future.

Use a split composition:

- Left: company introduction and business positioning.
- Right: interactive 3D sculpture.

The sculpture should represent engineering, intelligence and innovation through interconnected glass forms. Use subtle scroll-responsive motion. Keep company copy concise and meaningful. Do not invent company achievements or customer numbers.

## 14. Interactive services section

**Suggested heading:** Technology without limits.

Create an expandable service list on the left and an interactive 3D preview on the right.

**Service categories:**

1. Software Engineering — Custom software, web applications and SaaS development.
2. Digital Experiences — Website development and mobile applications.
3. Artificial Intelligence — AI agents and business automation.
4. Cloud & DevOps — Cloud infrastructure, deployment and CI/CD.
5. Networking & Hardware — Networking, servers and hardware solutions.
6. Cybersecurity — Security assessments and protection.
7. Managed IT Services — Maintenance and ongoing technical support.
8. Technology Consulting — Technology strategy and digital transformation.

Each expanded service should contain: short description, relevant capabilities, interactive 3D illustration, Build With Us CTA.

Switch the 3D preview when the selected service changes. Use accessible accordion semantics. On mobile, display the preview within or directly after the expanded service content. Do not create eight simultaneously active WebGL canvases.

## 15. Industries section

**Suggested heading:** Built for your industry.

Use a responsive interactive bento grid.

**Industries:**

- Banking & Finance
- Healthcare
- Logistics & Transportation
- Manufacturing
- Government
- Education

Each industry should include: industry name, relevant technology challenges, short solution description, unique visual, contextual enquiry action.

Use subtle hover tilt and animated previews. Do not claim completed industry projects without evidence.

## 16. Technology ecosystem

**Suggested heading:** Powered by possibilities.

Create a hybrid experience consisting of:

- Animated technology logo marquee
- Interactive 3D technology network

The network should visualize connected software, AI, cloud, infrastructure and security capabilities.

**Interactions:** Mouse response, drag rotation, scroll-controlled animation, contextual technology labels.

**Technology logos:** Use authentic assets where permitted. Use monochrome versions where appropriate. Restore original colors on hover where suitable. Do not claim official partnerships without verification.

## 17. Product showcase

**Suggested heading:** Ideas turned into products.

**Showcase:**

- **WhatsFlow AI** — A WhatsApp-focused AI communication, CRM and automation product.
- **InsuBuddy** — An insurance technology and comparison platform.

Use: modern premium product cards, actual product screenshots when available, interactive device mockups, animated demonstrations, product detail links, accurate availability and development status.

Do not fabricate product capabilities or production readiness. If actual screenshots are unavailable, use clearly labeled concept previews.

## 18. Testimonials

Display testimonials only when genuine, verified customer content is available. Do not generate fake customer names, company names, photographs, ratings or reviews. Hide the section entirely when verified content is unavailable.

## 19. FAQ section

**Suggested heading:** Curiosity starts here.

Create a two-column layout:

- Left: heading and Ask NEX action.
- Right: animated FAQ accordion.

**Topics:** Services, Project discovery, Development process, Project timelines, Custom quotations, International clients, Maintenance and support, Consultation booking.

Use accessible accordion controls.

## 20. Consultation CTA

**Suggested headline:** Let's build what's next.

Create an interactive 3D portal using the existing brand materials and lighting.

**Primary CTA:** Build With Us

**Secondary action:** Book a Consultation

The experience should remain accessible and functional without WebGL.

## 21. Footer

Create a premium multi-column footer with an oversized SEBS Labs wordmark.

**Include:** Company navigation, Product navigation, Contact information, Social media links, Privacy Policy, Terms and Conditions, Copyright, Back to top.

Use only verified contact information and social URLs. Do not invent links.

## 22. Website routes

**Main public pages:**

- `/` — Home
- `/about` — About Us
- `/products` — Products
- `/careers` — Careers
- `/insights` — Blog & Insights
- `/contact` — Contact

**Supporting routes:**

- `/products/whatsflow-ai`
- `/products/insubuddy`
- `/careers/[slug]`
- `/insights/[slug]`
- `/build`
- `/assistant`
- `/privacy`
- `/terms`
- `/admin`

Services and industries should initially be presented on the homepage. Do not create unnecessary standalone pages. Preserve existing useful routes until an approved migration plan is established.

## 23. About page

Include: Company introduction, Mission and vision, Company capabilities, Development philosophy, Selected projects, Consultation CTA.

**Portfolio design:** Modern project cards, animated previews, subtle 3D hover tilt, full case-study access where content exists. Clearly distinguish completed client projects, internal products and concept projects.

## 24. Products page

Create a premium product showcase. Include: WhatsFlow AI, InsuBuddy, Product descriptions, Actual product visuals, Product capabilities, Accurate development status, Product detail navigation, Enquiry actions.

Do not present unfinished products as publicly available.

## 25. Careers page

Include: Company culture, Working at SEBS Labs, Available positions, Job detail pages, Application flow.

When no positions are available, display an appropriate empty state. Do not invent job vacancies.

## 26. Blog & Insights

Create a modern editorial magazine experience. Include: Featured article, Article categories, Article cards, Search where useful, Individual article pages, Related articles, SEO metadata.

Use a protected custom admin CMS in a later backend phase. Do not publish fabricated company announcements.

## 27. Contact page

Include: Verified company email, Project enquiry form, Consultation booking, Contact preferences.

Keep the page simple and conversion-focused. Do not introduce WhatsApp as a required communication channel.

## 28. NEX AI assistant

Create a small animated NEX widget and dedicated assistant page.

**Initial release:** Multilingual text conversations.

**Public website language:** English.

**AI assistant capabilities:**

- Answer questions about SEBS Labs.
- Recommend relevant services.
- Understand customer requirements.
- Generate project requirement summaries.
- Collect customer leads with consent.
- Help customers book consultations.
- Support multilingual conversations.

**Interface:** Split-screen layout, conversation on the left, interactive NEX character on the right, responsive mobile chat, accessible message composer, clear loading and error states.

The assistant must identify itself as an AI assistant. Do not make unsupported promises about pricing, project delivery or service availability. Use approved company knowledge. Do not expose provider API keys in browser code. Voice and file attachments are outside the initial release.

## 29. Build With Us experience

Create a hybrid project discovery experience.

**Flow:**

1. Start project discovery.
2. Choose AI consultation or standard enquiry.
3. Understand customer requirements.
4. Generate a structured project summary.
5. Allow customer review and correction.
6. Collect necessary contact information with consent.
7. Submit enquiry or book consultation.
8. Notify the SEBS Labs team.

**Required information:** Customer name, Email, Project requirements, Preferred contact method.

**Optional:** Company name, Country, Budget, Timeline.

Do not require an account. Allow customers to bypass the AI assistant. Do not display public pricing. Use custom quotations.

## 30. Backend architecture — later phase

Frontend first. Do not activate external paid services during the initial frontend phases.

**Recommended backend:** Supabase PostgreSQL, Supabase Auth, Supabase Storage, OpenRouter, Resend, Calendly.

Use server-side integration boundaries. Use environment variables and an example environment configuration. Never commit secrets. Provide development mocks for unconfigured services. Clearly distinguish mock functionality from working production integrations.

## 31. Admin dashboard — later phase

**Required initial features:** Protected admin authentication, Blog management, Article creation and editing, Draft and published states, Basic media management.

**Recommended supporting features:** Lead management, Project enquiry review, Consultation information, Lead status tracking.

Use authorized admin roles and MFA where supported. Implement database access controls. Do not create public admin registration. No customer account system in the initial release.

## 32. Recommended technology stack

Preserve existing compatible technologies.

**Preferred stack:** Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Poppins, Three.js, React Three Fiber, Drei, Blender, GSAP ScrollTrigger, Motion, Lenis, Zod, Vitest, Playwright, axe-core.

Do not install every recommended dependency automatically. Inspect existing packages first. Avoid duplicate animation systems and unnecessary dependencies.

## 33. Animation architecture

**React Three Fiber:** Real-time 3D, character animation, eye and head tracking, scene transitions.

**GSAP:** Cinematic scroll sequences, camera movement, heading reveals.

**Motion:** Component transitions, magnetic buttons, accordion expansion, card hover effects, page transitions.

**Lenis:** Smooth scrolling where compatible with accessibility.

**CSS:** Marquees, lightweight transitions, simple visual states.

Prevent conflicting animation ownership. Clean up event listeners, animation timelines and WebGL resources.

## 34. Custom cursor

Create a subtle animated AI-inspired cursor for compatible desktop devices.

**Requirements:** Smooth pointer following, contextual hover feedback, magnetic button interaction, no interference with clicking, no interference with text selection, disabled on touch devices, reduced-motion support.

Preserve the native cursor where necessary for accessibility.

## 35. Performance

Use adaptive quality levels:

- **High:** Detailed 3D, controlled dynamic lighting, full interactions.
- **Balanced:** Optimized geometry, reduced effects, limited reflections.
- **Lite:** Simplified 3D or static fallback, reduced device pixel ratio, essential interactions only.

**Requirements:** Lazy-load noncritical scenes, pause offscreen animations, avoid unnecessary WebGL contexts, compress textures and geometry, reserve image and canvas dimensions, prevent layout shifts, load essential content before decorative effects, provide WebGL failure fallbacks.

**Performance targets:**

- Mobile Lighthouse performance: 90+
- Accessibility: 95+
- SEO: 95+
- LCP: 2.5 seconds or less
- INP: 200ms or less
- CLS: 0.1 or less
- Desktop animation: target 60 FPS
- Mobile animation: target 30–60 FPS
- Compressed hero model: ideally under 2 MB

These are targets to measure, not results to claim without testing.

## 36. Accessibility

Target WCAG 2.2 AA.

Implement: Semantic HTML, keyboard navigation, visible focus states, accessible dialogs, accessible accordion controls, proper form labels, screen reader announcements, reduced-motion preferences, appropriate text contrast, accessible touch targets, meaningful image alternatives.

All essential business actions must work without 3D, custom cursors or scroll animations.

## 37. SEO and analytics

Implement in the appropriate phase: Page-specific metadata, canonical URLs, sitemap, robots configuration, Open Graph metadata, structured data, semantic headings, crawlable company and service information, optimized article pages, privacy-focused analytics.

Do not allow localhost or private staging to be indexed publicly. Do not fabricate structured-data ratings or company information.

## 38. Development phases

- **Phase 01:** Project audit, Git protection, design system, floating navbar and hero prototype.
- **Phase 02:** Production-quality NEX model and advanced interactions.
- **Phase 03:** About section and interactive services.
- **Phase 04:** Industries and technology ecosystem.
- **Phase 05:** Products, FAQ, consultation CTA and footer.
- **Phase 06:** About, Products, Careers, Insights and Contact pages.
- **Phase 07:** NEX assistant and Build With Us frontend.
- **Phase 08:** Backend, database, AI integration, booking, email and admin CMS.
- **Phase 09:** Security, accessibility, SEO, performance and complete QA.
- **Phase 10:** Final owner review and deployment preparation.

Each phase requires owner approval before proceeding.

## 39. Mandatory phase deliverables

At the end of each phase, provide:

- Implementation summary
- Files created
- Files modified
- Git branch and commit information
- Localhost preview URL
- Desktop screenshots
- Mobile screenshots
- Actual lint results
- Actual typecheck results
- Actual test results
- Actual build results
- Performance measurements where applicable
- Known issues
- Limitations
- Remaining work

Never claim that tests or screenshots were completed if the tools were unavailable.

## 40. Final implementation restrictions

Do not:

- Change the approved color palette.
- Use fonts other than Poppins for redesigned UI.
- Copy the Fuzz website.
- Create a generic website template.
- Add fabricated testimonials.
- Add fabricated business statistics.
- Add unverified technology partnerships.
- Expose secrets.
- Delete existing owner work.
- Deploy publicly.
- Purchase assets without approval.
- Activate paid services without approval.
- Continue to another phase without owner approval.

## 41. Immediate instruction

Treat this document as the master specification. Save it inside the existing project as `docs/redesign/master-specification.md`. Create a phase tracking document: `docs/redesign/progress.md`. Inspect the existing project and report its current state. Do not begin the complete redesign automatically. Wait for the separate Phase 01 implementation prompt.

---

END OF MASTER SPECIFICATION.
