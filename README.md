# Alert24 Checkout

Responsive mobile-first checkout page for traveller bookings with dynamic pricing, validation, and simulated thumbprint capture.

## Setup

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

## Pricing Logic

## Base Pricing:
- Ticket: ₹1000 per traveller
- Life Jacket: ₹100 per traveller (mandatory)
- GST: 18% applied on ticket total only

## Coupons:
- NEW10: ₹100 off (minimum 2 travellers)
- NEW20: ₹200 off (minimum 4 travellers)

## Calculation:
```
Payable = (Ticket Total + GST + Life Jackets) - Coupon Discount
```

## Validation Rules

- Customer Name: Required, non-empty string
- Phone: Exactly 10 numeric digits
- Travel Date: Future date only (past dates disabled)
- Traveller Name: Required for each traveller
- Traveller Age: Must be ≥ 1
- Thumbprint: Confirmation required before checkout

## Assumptions

- Life jackets are mandatory for all travellers at ₹100 per person
- Single coupon application per transaction
- HTML5 date input with browser timezone
- Frontend-only implementation, no backend or data persistence
- Traveller fields limited to name and age as per assignment requirements
- Thumbprint capture is simulated only, no biometric data collected or stored

## Project Structure

```
src/
├── App.tsx              Main checkout component
├── types.ts             TypeScript interfaces
├── pricing.ts           Pure pricing calculation functions
├── utils.ts             Date and validation utilities
├── styles.css           Mobile-first CSS
└── components/
    ├── TravellerItem.tsx    Individual traveller form
    ├── PriceSummary.tsx     Real-time price breakdown
    └── ThumbprintModal.tsx  Simulated biometric capture
```

## Architecture Notes

## Scalability:
- Pure functions in pricing.ts enable isolated unit testing
- Modular component structure supports feature expansion
- Centralized state management ready for Redux/Context API migration
- Zero runtime dependencies beyond React for minimal bundle size

## Code Quality:
- TypeScript ensures type safety across components
- Deterministic validation logic with clear error boundaries
- CSS utility classes eliminate inline styles for maintainability
- Accessible form controls with proper labels

## Application Logic

- State: Managed in [src/App.tsx](src/App.tsx) with customer, travellers, coupon, and modal state. Totals recalc on any change.
- Pricing: Pure functions in [src/pricing.ts](src/pricing.ts) compute:
  - Ticket $T = 1000 \times n$
  - GST $G = 0.18 \times T$
  - Life Jackets $L = 100 \times n$
  - Coupon $C$ by code (NEW10, NEW20) and $n$
  - Payable $P = (T + G + L) - C$
- Validation: Rules implemented in [src/utils.ts](src/utils.ts) for name, phone (10 digits), future date, traveller name, and age ≥ 1; blocks checkout until valid.
- Components:
  - [src/components/TravellerItem.tsx](src/components/TravellerItem.tsx): per-traveller inputs and validation.
  - [src/components/PriceSummary.tsx](src/components/PriceSummary.tsx): live breakdown of $T, G, L, C, P$.
  - [src/components/ThumbprintModal.tsx](src/components/ThumbprintModal.tsx): simulated thumbprint confirmation before payment.
- Coupons: NEW10 requires $n \ge 2$; NEW20 requires $n \ge 4$; only one coupon allowed.
- UX: Mobile-first styling in [src/styles.css](src/styles.css), past dates disabled, numeric-only phone input, clear errors.
