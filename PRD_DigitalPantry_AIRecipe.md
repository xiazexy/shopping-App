# PRD: Digital Pantry & AI Recipe Recommendation Feature
## M&S Mobile App — Food Waste Reduction Initiative

| Field | Value |
|---|---|
| Document Version | v1.0 |
| Date | 2026-03-20 |
| Status | Draft — Awaiting Stakeholder Review |
| Product Area | M&S Mobile App (Consumer) |
| Feature Name | Smart Pantry & Recipe Manager |
| Author | Product Team |
| Reviewers | Engineering Lead, UX Lead, Data & AI Team, Legal/GDPR |

---

## 1. Executive Summary

Every year, UK households throw away approximately £700 worth of edible food. A significant portion of this waste originates immediately after a grocery shop — perishable items bought with good intentions but forgotten at the back of the fridge. M&S customers already receive a "Use First" nudge at the self-checkout kiosk (via the FreshnessCard QR code), but there is no persistent, home experience that carries this intention through to the kitchen.

This document defines the **Smart Pantry & Recipe Manager** feature for the M&S mobile app: a zero-effort digital food inventory that auto-populates from purchase history, surfaces near-expiry alerts, and generates personalised AI recipes using what the customer already owns — driving food waste reduction, deepening app engagement, and creating incremental basket value through recipe-led ingredient upsell.

---

## 2. Problem Statement

### 2.1 The Post-Purchase Drop-Off

The checkout experience (in-store or via Ocado/M&S.com) is the last structured touchpoint M&S has with a customer before food is consumed — or wasted. After leaving the store, customers have:

- No visibility into which of their purchased items are near expiry
- No easy way to connect "what's in my fridge" to "what can I cook tonight"
- No reminder system tied to actual purchase behaviour

### 2.2 Current Gaps

| Gap | Impact |
|---|---|
| Customers manually manage fridge contents | High friction → abandoned habit |
| Recipe apps don't know what you just bought | Generic recommendations, not personalised |
| Near-expiry discounts at kiosk create waste risk | Customer buys discounted spinach but forgets to use it |
| QR code on kiosk receipt links to app but no persistent state | One-time visit, no retention |

### 2.3 Opportunity

M&S Sparks loyalty members generate rich, transactional purchase data with every shop. This data can be transformed — with consent — into an intelligent, proactive food management layer inside the existing M&S app, creating a service customers cannot easily replicate with competitors.

---

## 3. Goals & Success Metrics

### 3.1 Business Goals

- Reduce reported food waste per M&S Sparks household by **≥15%** within 12 months of launch
- Increase M&S app monthly active users (MAU) by **+20%** through pantry/recipe engagement
- Drive incremental online basket adds via recipe ingredient suggestions at a rate of **≥8% conversion** on surfaced ingredients
- Strengthen Sparks loyalty programme stickiness (reduce churn)

### 3.2 Key Performance Indicators (KPIs)

| Metric | Target (12 months post-launch) |
|---|---|
| Digital Pantry DAU / MAU ratio | ≥ 35% |
| Near-expiry alert open rate | ≥ 45% |
| Recipe generation per active user / month | ≥ 4 |
| "Add to basket" conversion from recipe ingredient suggestion | ≥ 8% |
| User-reported food waste reduction (survey) | ≥ 15% |
| Pantry feature retention at Day 30 | ≥ 50% |

### 3.3 Non-Goals

- Replacing the M&S grocery website or delivery service
- Achieving calorie tracking or full nutritional logging (Phase 2+)
- Supporting non-M&S purchases in the pantry (Phase 3+)

---

## 4. User Personas

### Persona A — "The Busy Parent" (Primary)
**Name:** Sarah, 38, Chiswick
**Situation:** Two children under 10, full-time job. Shops at M&S weekly for convenience and quality. Often throws away fresh herbs, salad leaves, and chicken because she forgets what's in the fridge after a hectic week.
**Motivation:** Reduce guilt and household spend on wasted food. Save time deciding what to cook.
**Pain Point:** "I've bought fresh spinach three times this month and thrown it away twice."
**Key Need:** Proactive alerts + one-tap dinner ideas using what she has.

### Persona B — "The Eco-Conscious Millennial" (Primary)
**Name:** Marcus, 29, Shoreditch
**Situation:** Environmentally aware, shops at M&S for ethical sourcing. Tracks his carbon footprint. Buys near-expiry discounted items deliberately to reduce waste but sometimes fails to use them.
**Motivation:** Close the loop on his sustainability values. Prove to himself he's not wasting food.
**Pain Point:** "I bought the reduced chicken at 6pm and then ordered Deliveroo by 8pm."
**Key Need:** Immediate, actionable recipe inspiration at the moment of purchase.

### Persona C — "The Retired Solo Shopper" (Secondary)
**Name:** Margaret, 67, Bath
**Situation:** Lives alone, shops in small quantities, often over-estimates portions. Prefers simple recipes. Less comfortable with technology but trusts M&S.
**Motivation:** Reduce waste and simplify meal planning.
**Pain Point:** Portions too large, half a pack of salmon goes unused.
**Key Need:** Portion-adjusted recipes, simple interface, large text, voice-accessible.

---

## 5. Feature Scope

### 5.1 In Scope (This PRD)

- **F1** Digital Pantry Auto-Sync from Sparks purchase history
- **F2** Perishable item detection, expiry estimation, and push alert engine
- **F3** AI-powered recipe generation prioritising near-expiry items
- **F4** Reverse shopping — missing ingredient add-to-basket from recipe view
- Kiosk QR code deep-link entry point into the pantry feature
- Sparks member authentication and consent flow
- GDPR-compliant data handling and preference controls

### 5.2 Out of Scope

| Item | Reason |
|---|---|
| Manual item entry for non-M&S purchases | Phase 2 — barcode scanner MVP |
| Full nutritional / macro tracking | Phase 2 |
| Social recipe sharing | Phase 3 |
| Integration with third-party recipe databases | Phase 2 (Yummly, BBC Good Food API) |
| Real-time fridge camera / computer vision | Phase 3 |
| Apple Watch / Wear OS companion | Phase 3 |

---

## 6. Functional Requirements

---

### F1 — Digital Pantry Auto-Sync

**Description:** When a Sparks member completes a purchase (in-store, self-checkout, or online), their purchased items are automatically ingested into the "My Pantry" section of the M&S app. No manual entry required.

**F1.1** The system SHALL sync all items from a completed Sparks transaction to the user's pantry within **5 minutes** of purchase confirmation.

**F1.2** Each pantry item SHALL store:
- Product name and variant (e.g., "Baby Spinach 100g")
- Product SKU / barcode
- Purchase date
- Estimated expiry date (calculated from product category shelf-life database)
- `perishable` flag (equivalent to the `useFirst` flag in the kiosk data model)
- Purchase price (including any applied discount)
- Quantity purchased
- Consumption status: `in_pantry` | `used` | `discarded`

**F1.3** Items SHALL be displayed sorted by estimated expiry date (soonest first) by default.

**F1.4** Users SHALL be able to mark items as "Used" or "Discarded" with a single tap, removing them from the active pantry view.

**F1.5** The system SHALL maintain a 90-day pantry history for analytics and personalisation purposes, even after items are marked consumed.

**F1.6** Users SHALL be able to view pantry by category tabs: All / Fridge & Fresh / Bakery / Dairy / Store Cupboard.

**F1.7** The pantry SHALL display a visual expiry urgency indicator:
- Green: ≥ 4 days remaining
- Amber: 2–3 days remaining
- Red: ≤ 1 day remaining / today
- Grey: Estimated expiry passed (with "Did you use this?" prompt)

---

### F2 — Perishable Item Detection & Alert Engine

**Description:** The system proactively notifies users about items nearing expiry, using purchase data and shelf-life models.

**F2.1** Upon sync, the system SHALL classify each item as `perishable` or `non-perishable` using a product category shelf-life reference table maintained by the M&S data team.

**F2.2** The system SHALL send a push notification when a `perishable` item reaches **2 days before estimated expiry**, unless the user has already marked it consumed.

**F2.3** The system SHALL send a same-day push notification for items expiring **today**.

**F2.4** Push notifications SHALL include:
- Item name(s) expiring soon
- A CTA deep-linking directly to the AI recipe generator pre-loaded with those items
- Example: *"Your baby spinach expires today. Tap to see tonight's dinner ideas."*

**F2.5** Users SHALL be able to configure alert timing preferences (e.g., morning 8am, evening 6pm, or both) and opt out of specific item categories.

**F2.6** Alert frequency SHALL be capped at **2 push notifications per day** to avoid notification fatigue. Digest mode (single daily summary) SHALL be offered as an alternative.

**F2.7** For items purchased at a near-expiry discount (indicated by `discount` field in the purchase record), the system SHALL trigger an alert **within 4 hours** of purchase — the "strike while the iron is hot" moment.

---

### F3 — AI Recipe Generation

**Description:** An AI recipe engine generates personalised recipes that prioritise near-expiry pantry items, aligned to the user's dietary preferences and purchase history.

**F3.1** The Recipe Generator screen SHALL accept as primary inputs:
- Current pantry contents (auto-populated)
- Filter for "Use First" items only (default: ON)
- Serving size selector (1–6 people)
- Dietary filters: Vegetarian, Vegan, Gluten-Free, Dairy-Free, Halal, Kosher

**F3.2** The AI model SHALL generate a minimum of **3 recipe suggestions** per request, ranked by proportion of near-expiry pantry items utilised.

**F3.3** Each recipe card SHALL display:
- Recipe name and hero image
- Estimated cook time
- Difficulty level (Easy / Medium / Advanced)
- List of required ingredients, with pantry-owned items visually highlighted
- Missing ingredients (those not in the pantry) listed separately
- Nutritional summary (calories, protein, carbs, fat)
- Step-by-step cooking instructions

**F3.4** The AI SHALL personalise recipe suggestions using:
- Items with `perishable: true` and earliest expiry dates (highest weight)
- User's 90-day purchase history (flavour profile inference)
- Previously saved / rated recipes
- Household serving size preference (stored from Sparks profile)

**F3.5** Users SHALL be able to save, share (internally), and rate recipes (thumbs up / thumbs down) to improve personalisation.

**F3.6** Recipe generation SHALL complete within **3 seconds** under normal network conditions (4G / WiFi).

**F3.7** The system SHALL offer an offline fallback: if no network is available, it SHALL serve the 5 most recently generated recipes from local cache.

**F3.8** The AI recipe engine SHALL NOT surface recipes that conflict with the user's stored dietary restrictions.

**F3.9** When entering from the kiosk QR code deep-link, the app SHALL automatically launch the Recipe Generator pre-filtered to the items from that specific transaction (passed via deep-link parameters).

---

### F4 — Reverse Shopping (Missing Ingredient Upsell)

**Description:** When a generated recipe includes ingredients the user does not currently own, the system offers a frictionless path to add those items to the user's M&S online shopping basket or a reusable shopping list.

**F4.1** Each missing ingredient in a recipe view SHALL have an "Add to Basket" button and an "Add to List" button.

**F4.2** Tapping "Add to Basket" SHALL attempt to resolve the ingredient to a specific M&S product SKU and add it directly to the user's active M&S.com / Ocado M&S delivery basket.

**F4.3** If multiple product matches exist for an ingredient (e.g., "olive oil" → 3 SKUs), the system SHALL display a bottom-sheet selector showing top 3 matches (ranked by relevance and purchase history), before adding to basket.

**F4.4** A "Add all missing ingredients" bulk action SHALL be available at the bottom of each recipe's ingredient list.

**F4.5** If the user has no active delivery slot, the system SHALL prompt them to set one up or add items to a named shopping list for their next in-store trip.

**F4.6** Each ingredient upsell event SHALL be tracked with recipe ID, ingredient SKU, and conversion outcome for analytics.

---

## 7. User Stories

### F1 — Digital Pantry

```
As a Sparks member who just completed a self-checkout,
When I scan the QR code on the kiosk FreshnessCard,
Then the M&S app opens to My Pantry showing all items from my transaction,
  with perishable items listed first and sorted by expiry date.

As a Sparks member,
When I complete an in-store purchase using my Sparks card,
Then within 5 minutes my pantry in the M&S app automatically updates
  with the new items from my transaction.

As a user viewing My Pantry,
When I have consumed an item,
Then I can mark it as "Used" with a single tap
  and it disappears from the active pantry view.
```

### F2 — Alerts

```
As a user with baby spinach expiring in 2 days,
When it is 6pm on the day before expiry,
Then I receive a push notification reading:
  "Your baby spinach is nearly past its best. Tap for recipe ideas."
  with a direct link to the AI recipe generator pre-loaded with spinach.

As a user who purchased near-expiry discounted chicken at checkout,
When 4 hours have not yet passed since purchase,
Then I receive a timely alert reminding me to plan a meal using it tonight.

As a user who prefers minimal notifications,
When I open notification settings,
Then I can choose "Daily Digest" mode and receive a single
  morning summary of all items expiring within 3 days.
```

### F3 — AI Recipe

```
As a user with baby spinach (1 day remaining) and chicken breast (2 days remaining) in my pantry,
When I open the Recipe Generator,
Then the top recipe suggestions all include spinach and/or chicken as primary ingredients,
  and my pantry items are visually highlighted green in the ingredient list.

As a user with a "Gluten-Free" dietary filter saved,
When the AI generates recipes,
Then no recipes contain gluten-containing ingredients.

As a user entering from the kiosk QR code,
When the app deep-link opens,
Then the Recipe Generator is pre-populated with the items from my most recent transaction.
```

### F4 — Reverse Shopping

```
As a user viewing a recipe that requires olive oil (not in my pantry),
When I tap "Add to Basket" next to olive oil,
Then the M&S Extra Virgin Olive Oil 500ml is added to my delivery basket
  and I see a confirmation toast: "Added to your M&S basket."

As a user viewing a recipe with 3 missing ingredients,
When I tap "Add all missing to basket",
Then all 3 items are resolved to M&S SKUs and added to my basket in one action.
```

---

## 8. User Flow Diagrams

### Flow A — Post-Kiosk Entry (QR Scan)

```
[Kiosk: FreshnessCard shown after payment]
        |
        v
[Customer scans QR code]
        |
        v
[M&S App opens — deep-link with transaction_id param]
        |
   [Logged in?]
   YES |          | NO
       v          v
[Pantry syncs  [Sparks login / biometric auth]
 transaction]          |
       |               v
       v          [Pantry syncs transaction]
[My Pantry view — perishables highlighted red/amber]
        |
        v
[Tap "Get Recipe Ideas"] --> [AI Recipe Generator — pre-filtered to this transaction's items]
        |
        v
[Recipe selected] --> [Recipe Detail — pantry items highlighted]
        |
        v
[Missing ingredients listed] --> [Add to Basket / Add to List]
```

### Flow B — Expiry Alert Entry

```
[Push Notification: "Spinach expires today — see dinner ideas"]
        |
        v
[Tap notification]
        |
        v
[AI Recipe Generator — pre-filtered to expiring items]
        |
        v
[Recipe Detail]
        |
        v
[Missing ingredients] --> [Add to Basket]
```

### Flow C — Browse & Plan (Organic Entry)

```
[M&S App Home] --> [My Pantry tab]
        |
        v
[Pantry view — sorted by expiry, red/amber badges visible]
        |
        v
[Tap "Cook with these" on a red-badge item]
        |
        v
[AI Recipe Generator pre-loaded with that item]
        |
        v
[Select recipe] --> [Recipe detail] --> [Add missing ingredients]
```

---

## 9. Non-Functional Requirements

### 9.1 Performance

| Requirement | Target |
|---|---|
| Pantry sync latency (post-purchase) | ≤ 5 minutes |
| App launch to pantry load | ≤ 2 seconds |
| AI recipe generation response time | ≤ 3 seconds (P95) |
| Add to basket action | ≤ 1.5 seconds confirmation |

### 9.2 Data Privacy & GDPR

- All pantry data processing requires explicit user consent at onboarding, presented in plain English
- Sparks purchase data used for pantry sync is subject to M&S's existing data processing agreement — no new legal basis required if framed as "service personalisation"
- Users can view, export, and delete all pantry data from within the app (right to access / right to erasure)
- AI recipe personalisation uses on-device inference where feasible; raw purchase data is never sent to third-party AI providers
- Recipe preference data (saves, ratings) is stored server-side under the same Sparks data agreement

### 9.3 Accessibility

- All text must meet WCAG 2.1 AA contrast ratios
- Expiry urgency indicators must not rely on colour alone (include text label + icon)
- Recipe and pantry screens must support Dynamic Type (iOS) / Font Scale (Android) up to 200%
- Full VoiceOver / TalkBack compatibility required
- Tap targets minimum 44×44pt

### 9.4 Offline Mode

- Last-synced pantry state cached locally (SQLite / CoreData)
- Last 5 generated recipes cached for offline viewing
- "Add to Basket" disabled with informational message when offline
- Graceful degradation: all core pantry features functional without network

### 9.5 Platform Support

- iOS 16+ and Android 10+ (API 29+)
- Tablet layout supported (iPad, Android tablets ≥ 10")
- Dark mode supported

---

## 10. Technical Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    M&S BACKEND PLATFORM                      │
│                                                             │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │  POS / Kiosk │    │  Sparks      │    │  Product     │  │
│  │  Transaction │───>│  Loyalty API │    │  Catalogue   │  │
│  │  Service     │    │  (member ID, │    │  Service     │  │
│  └──────────────┘    │   receipts)  │    │  (SKU, expiry│  │
│                      └──────┬───────┘    │   shelf-life)│  │
│                             │            └──────┬───────┘  │
│                             v                   v          │
│                      ┌──────────────────────────────────┐  │
│                      │       Pantry Sync Service         │  │
│                      │  (purchase → pantry item mapping) │  │
│                      └─────────────┬────────────────────┘  │
│                                    │                        │
│                      ┌─────────────v────────────────────┐  │
│                      │       Pantry Data Store            │  │
│                      │  (PostgreSQL, per-member pantry)  │  │
│                      └─────────────┬────────────────────┘  │
│                                    │                        │
│          ┌─────────────────────────┼──────────────────┐    │
│          │                         │                  │    │
│   ┌──────v──────┐        ┌─────────v──────┐  ┌───────v──┐ │
│   │Alert Engine │        │  AI Recipe API │  │Basket    │ │
│   │(expiry calc,│        │(LLM + pantry   │  │Integration│ │
│   │push notifs) │        │ context prompt)│  │(M&S.com) │ │
│   └─────────────┘        └────────────────┘  └──────────┘ │
└─────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────v───────────────┐
                    │        M&S MOBILE APP          │
                    │  ┌──────────────────────────┐ │
                    │  │   My Pantry Screen        │ │
                    │  │   Recipe Generator        │ │
                    │  │   Recipe Detail           │ │
                    │  │   Notification Handler    │ │
                    │  │   Basket Integration      │ │
                    │  └──────────────────────────┘ │
                    └───────────────────────────────┘
```

### 10.1 Data Flow: Kiosk → App

1. Kiosk transaction completes → POS emits `transaction_completed` event with Sparks member ID and item list (including `useFirst` flags from the product catalogue)
2. Pantry Sync Service receives event → fetches product shelf-life data for each SKU → creates pantry item records with estimated expiry dates
3. Mobile app polls (or receives push via WebSocket/FCM) → local pantry cache updated
4. Deep-link QR (from kiosk FreshnessCard) encodes `transaction_id` → app uses this to jump directly to that transaction's pantry items in Recipe Generator

### 10.2 AI Recipe Engine

- **Option A (Recommended for MVP):** M&S-hosted LLM with structured prompt: pantry items + expiry dates + dietary restrictions + serving size → JSON recipe output
- **Option B (Phase 2):** Fine-tuned recipe model on M&S product catalogue for higher ingredient specificity
- Recipe prompts MUST NOT include raw personal data — only product names and quantities

### 10.3 Upstream Data Schema Alignment

The mobile app pantry item schema mirrors the kiosk product data model:

```json
{
  "pantry_item_id": "uuid",
  "member_id": "sparks_id",
  "sku": "string",
  "name": "string",
  "variant": "string",
  "purchase_date": "ISO8601",
  "estimated_expiry": "ISO8601",
  "perishable": "boolean",       // maps to kiosk useFirst flag
  "purchase_price": "decimal",
  "discount_applied": "boolean",
  "quantity": "integer",
  "status": "in_pantry | used | discarded"
}
```

---

## 11. Integration Points

| Integration | Owner | Notes |
|---|---|---|
| Sparks Loyalty API | M&S Data Platform | Existing API — add pantry sync endpoint |
| POS / Kiosk Transaction Events | M&S Retail Tech | Kiosk already emits `useFirst` flags; extend event payload |
| Product Shelf-Life Database | M&S Buying/Quality | New dataset needed; ~2000 SKU categories to be mapped |
| M&S App Push Notification Service | Mobile Platform | FCM (Android) + APNs (iOS) — existing infrastructure |
| M&S.com / Ocado Basket API | eCommerce | Existing basket add API; confirm OAuth scope for mobile app |
| Kiosk QR Deep-Link | Kiosk Team | FreshnessCard QR currently links to generic app page; update to encode `transaction_id` |
| AI Recipe API | Data & AI Team | New internal service; evaluate Claude API or Azure OpenAI |

---

## 12. Design Principles & UX Guidelines

### 12.1 Zero Manual Entry

The pantry populates automatically. No user should ever need to type in a food item. This is the core value proposition and must be protected at all costs — features that require manual data entry should be Phase 2+ optional additions, never baseline requirements.

### 12.2 Expiry-First Information Architecture

Across all pantry views, near-expiry items must be the most visually prominent element. The red/amber/green urgency system must be instantly readable at a glance — not buried in item detail pages.

### 12.3 M&S Brand Consistency

- Primary green: `#006B54` (matches kiosk design system)
- Background: `#F4F3F0` (warm beige — matches kiosk)
- Typography: As per M&S mobile design system
- Tone of voice: Warm, encouraging, not alarmist. "Your spinach is at its best today — here's a lovely way to use it" not "WARNING: EXPIRES TODAY"

### 12.4 One-Tap Actions

Every primary action (mark used, get recipe, add to basket) must be achievable in a single tap from the pantry list view. No action should require more than 3 taps from the home screen.

### 12.5 Recipe Cards Feel Curated, Not Algorithmic

AI-generated recipes must be presented with high-quality imagery (M&S food photography standards) and editorial-quality descriptions. Users should feel they are receiving chef recommendations, not computer output.

---

## 13. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Shelf-life estimation inaccurate for some SKUs | High | Medium | Start with 80% of top-selling perishable SKUs; allow user to manually adjust expiry date |
| Low QR scan rate from kiosk | Medium | Medium | Also surface pantry sync prompt in post-purchase email / Sparks notification |
| AI recipe quality inconsistent | Medium | High | Human editorial review of recipe output; thumbs-down feedback triggers model retraining flag |
| Basket API rate limits or downtime | Low | Medium | Queue failed basket adds; retry with user notification |
| GDPR consent drop-off at onboarding | Medium | High | A/B test consent copy; make value prop (food waste saving) prominent before asking for consent |
| Kiosk team delivery delay on QR deep-link update | Medium | Low | Feature works without kiosk integration; direct-to-app pantry sync is primary path |
| Notification opt-out fatigue | Medium | Medium | Intelligent frequency capping; test digest vs. instant alert preferences |

---

## 14. Phased Roadmap

### Phase 1 — MVP (Months 1–4)

**Scope:**
- Sparks purchase data → auto-populated pantry
- Perishable item detection using shelf-life database (top 200 perishable SKUs)
- Expiry-based push alerts (2-day and same-day)
- AI recipe generation using pantry items (LLM-powered, 3 recipes per request)
- Missing ingredient add-to-list (shopping list only, no basket integration)
- Kiosk QR deep-link into pantry (requires kiosk team dependency)
- Basic dietary filters (Vegetarian, Vegan, Gluten-Free)

**Success Gate:** 35% of users who open the feature use it again within 7 days

---

### Phase 2 — Enhanced AI & Basket Integration (Months 5–8)

**Scope:**
- Add-to-basket integration with M&S.com / Ocado
- Expanded shelf-life database (full product range, ~2000 SKUs)
- Pantry categorisation tabs (Fridge / Bakery / Dairy / Store Cupboard)
- Recipe save, rate, and history
- Fine-tuned recipe model on M&S product catalogue
- Near-expiry discount purchase → immediate alert (4-hour window)
- Nutritional summary on recipe cards
- Offline mode (cached pantry + cached recipes)
- Tablet UI optimisation

**Success Gate:** ≥8% add-to-basket conversion from recipe ingredient suggestions

---

### Phase 3 — Community & Expansion (Months 9–14)

**Scope:**
- Manual item entry (barcode scanner for non-M&S items)
- Integration with third-party recipe databases (BBC Good Food, Yummly)
- Social features: share recipes, household pantry sharing
- Sustainability impact dashboard ("You saved X kg of food this month")
- Voice assistant integration (Siri Shortcuts / Google Assistant)
- Meal planning calendar (plan 5-day meals from pantry)

---

## 15. Open Questions

| # | Question | Owner | Deadline |
|---|---|---|---|
| OQ1 | What is the legal basis for using Sparks purchase data for pantry sync? Does existing DSA cover this or does M&S Legal need to update the Sparks T&Cs? | Legal / DPO | Before Phase 1 build start |
| OQ2 | Which AI provider is preferred for the recipe LLM? Internal M&S model, Claude API (Anthropic), or Azure OpenAI? | Data & AI Team | Month 1 |
| OQ3 | Can the M&S.com basket API support direct adds from the mobile app for delivery slots not yet booked? | eCommerce | Month 2 |
| OQ4 | What is the kiosk team's estimated delivery date for encoding `transaction_id` in the FreshnessCard QR code? | Retail Tech / Kiosk Team | Month 1 |
| OQ5 | Should the shelf-life database be owned by M&S Buying team or derived from product label data (e.g., "Use By" parsing from product metadata)? | M&S Buying + Data | Month 2 |
| OQ6 | Will recipe imagery be AI-generated or sourced from M&S food photography library? | Creative / Content | Month 3 |
| OQ7 | Is there appetite for a "food waste saved" gamification layer in the Sparks points scheme (e.g., bonus points for marking items "Used" before expiry)? | Sparks / Marketing | Phase 2 planning |

---

## Appendix A — Expiry Shelf-Life Reference (Sample)

| Product Category | Estimated Fridge Life After Purchase |
|---|---|
| Fresh bagged salad / spinach | 3–5 days |
| Fresh chicken / poultry | 2–3 days |
| Fresh fish / seafood | 1–2 days |
| Fresh berries | 3–5 days |
| Fresh bread / bakery | 2–4 days |
| Fresh pasta | 3–5 days |
| Hard cheese | 14–21 days |
| Yogurt / soft cheese | 7–14 days |
| Whole milk | 5–7 days |
| Root vegetables (carrots, potatoes) | 14–21 days |

*Note: Actual shelf life is determined by the "Use By" or "Best Before" date on-pack; this table provides fallback estimates for products where on-pack date data is not available in the product catalogue.*

---

## Appendix B — Connections to Existing Kiosk Project

The M&S self-checkout kiosk (React / Vite) at `c:/Users/17424/Desktop/Checkout` implements the following relevant touchpoints that this mobile feature depends on:

| Kiosk Component | File | Relevance to Mobile PRD |
|---|---|---|
| `useFirst` product flag | `src/data/items.js` | Maps to `perishable` field in pantry item schema |
| FreshnessCard | `src/components/FreshnessCard.jsx` | Displays QR code directing to M&S app — should be updated to encode `transaction_id` as deep-link param |
| QR Code generator | `src/components/QRCode.jsx` | Generates the QR; URL parameter schema to be agreed with mobile team |
| UseFirstBadge | `src/components/UseFirstBadge.jsx` | Visual pattern to be replicated in mobile pantry expiry badge design |
| Item data model | `src/data/items.js` | Source schema for pantry sync mapping (name, variant, price, discount, useFirst) |

---

*End of Document — PRD v1.0*
*Next Review: Sprint Planning — Phase 1 kickoff*
