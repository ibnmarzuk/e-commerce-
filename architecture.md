# Atelier Noir — Architecture & Design

## Design exploration

- 0.04 — Neo-editorial gallery: restrained black-and-ivory palette, oversized serif headlines, split-image compositions, and slow fade transitions.
- 0.03 — Soft brutalist atelier: raw surfaces, sharp black rules, condensed type, and utilitarian product indexing.
- 0.02 — Modernist salon: warm stone neutrals, modular typography, and quiet object-led storytelling.

## Selected direction: Neo-editorial gallery

### Design movement
A contemporary fashion editorial translated into a calm, tactile storefront: precise type, full-bleed imagery, asymmetrical pacing, and the feeling of a printed lookbook with the responsiveness of a digital boutique.

### Core principles
1. Let the products carry the visual weight; controls stay quiet and legible.
2. Use generous whitespace and strong rules to create rhythm instead of decorative UI.
3. Pair warm editorial serif headlines with a clean utilitarian sans-serif for commerce.
4. Keep interactions immediate, subtle, and reversible.

### Color philosophy
A warm parchment background (#F4F2ED) makes product imagery feel considered rather than stark. Ink (#151515) anchors hierarchy, while tobacco and muted gold provide a restrained signature accent. The palette should feel collected from paper, leather, and stone.

### Layout paradigm
Pages alternate between asymmetrical editorial moments and dense but airy commerce grids. On desktop, hero imagery sits opposite a text-led block with an oversized number; on mobile, the hierarchy becomes a single vertical narrative with clear scroll landmarks.

### Signature elements
- A thin tobacco rule used as a quiet divider and product metadata marker.
- Small uppercase labels with generous tracking for navigation and index-like details.
- A monogram mark (AN) paired with the wordmark rather than a standalone symbol.

### Interaction philosophy
Every click should leave a visible trace: wishlist buttons switch to a filled state, cart actions use toast feedback, filters update count and grid instantly, and the cart drawer never steals the user's page context.

### Animation
Use 180–300ms opacity/transform transitions, image scale from 1.02 to 1 on hover, and small upward reveals for cards. Avoid continuous motion and bounce. Respect reduced-motion preferences.

### Typography system
- Display: Cormorant Garamond, fallback Georgia; used for hero headlines, product names, and editorial pull quotes.
- Interface: DM Sans, fallback system sans; used for navigation, labels, prices, buttons, and body copy.
- Hierarchy: display 64–112px on desktop; 44–64px on mobile. Labels 10–11px uppercase with 0.18em tracking. Body 14–16px with 1.55 line-height.

### Brand essence
A quiet wardrobe and objects edit for people who buy fewer, better things. Personality: assured, tactile, precise.

### Brand voice
Headlines are short and declarative. CTAs describe the next action without hype.
- “Objects with a longer life.”
- “View the edit”

### Wordmark & logo
A compact AN monogram sits in a small square before the spaced Atelier Noir wordmark. The mark is typographic and architectural, designed to read like a gallery inventory stamp.

### Signature brand color
Tobacco #9B6444 — a warm, ownable brown that connects leather, paper, and sun-baked stone without becoming ornamental.

## Application structure

- `client/src/data/catalog.ts`: typed product catalogue and formatter helpers.
- `client/src/lib/store.tsx`: localStorage-backed cart and wishlist store; the interface is designed to swap to API-backed mutations later.
- `client/src/pages/Home.tsx`: storefront shell, responsive landing experience, shop index, product detail, account, cart drawer, and checkout surfaces.
- `client/src/App.tsx`: route map and global providers.
- `public/manus-routes.json`: route manifest for the Webdev gateway.
- `server/` and `drizzle/`: initialized backend/database surfaces retained for future authentication, inventory, order persistence, and Stripe webhooks.
