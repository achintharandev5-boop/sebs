# Phase 05 bundle analysis

These values are median browser-observed compressed network transfers in KiB, including request overhead. They include scripts fetched during the Lighthouse navigation window, which can include framework prefetch or deferred features when already in range. They do not represent the sum of every chunk on disk.

| Route | Profile | JS transfer | JS requests | CSS transfer | Image transfer |
| --- | --- | ---: | ---: | ---: | ---: |
| / | mobile | 289.5 → 211.8 | 12 → 11 | 15.7 → 16.0 | 203.8 → 140.2 |
| / | desktop | 311.7 → 211.8 | 16 → 11 | 21.6 → 16.0 | 220.7 → 157.1 |
| /services | mobile | 291.6 → 169.9 | 14 → 12 | 17.1 → 17.3 | 8.2 → 8.2 |
| /services | desktop | 312.3 → 169.9 | 17 → 12 | 23.0 → 17.3 | 8.2 → 8.2 |
| /services/ai-agents | mobile | 296.6 → 174.4 | 15 → 13 | 18.9 → 19.2 | 8.2 → 8.2 |
| /services/ai-agents | desktop | 312.3 → 174.4 | 17 → 13 | 23.0 → 19.2 | 8.2 → 8.2 |
| /insights | mobile | 299.1 → 177.4 | 14 → 12 | 18.2 → 18.4 | 8.2 → 8.2 |
| /insights | desktop | 311.7 → 177.4 | 16 → 12 | 21.6 → 18.4 | 8.2 → 8.2 |
| Synthetic article | mobile | 305.9 → 184.1 | 15 → 13 | 18.1 → 18.3 | 17.3 → 17.3 |
| Synthetic article | desktop | 318.5 → 184.1 | 17 → 13 | 21.6 → 18.3 | 17.3 → 17.3 |
| /about | mobile | 297.0 → 218.8 | 13 → 12 | 17.3 → 17.6 | 8.2 → 8.2 |
| /about | desktop | 311.7 → 218.8 | 16 → 12 | 21.6 → 17.6 | 8.2 → 8.2 |
| /contact | mobile | 294.5 → 172.3 | 13 → 11 | 17.6 → 17.9 | 8.2 → 8.2 |
| /contact | desktop | 311.7 → 172.3 | 16 → 11 | 21.6 → 17.9 | 8.2 → 8.2 |

- **Shared shell.** The NEX toggle is now separate from conversation UI, streaming logic and Markdown. Lenis loads after a fine-pointer wheel event. Shared reveal wrappers no longer need Motion React or Tailwind class merging on their execution path. Desktop navigation still uses ordinary Next links and avoids loading linked routes before any navigation.
- **Page-specific work.** The About statement and icons render on the server. GSAP and ScrollTrigger are loaded by an effect as the statement approaches the viewport. The private conversation, newsletter and contact endpoints remain dynamic. MDX continues to render on the server.
- **CSS.** Homepage service styles now load with that section. Global CSS retains shared tokens, hero, navigation and accessibility rules.
- **3D modules.** The repository still contains legacy Three.js and WebGL components. Source-reference inspection found no imports from live App Router entries. Their removal from development dependencies was outside the measured browser payload work, and the legacy files remain available.
- **Static media.** The 14 logo assets used by the ecosystem, including both Odoo variants, went from 179,429 to 114,230 bytes in aggregate. The live images are local lossless WebP derivatives of the original official assets. Original PNGs remain available for reuse and brand provenance. The existing article and project covers already use WebP.
