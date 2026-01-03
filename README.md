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
- Accessible form controls with proper labels and ARIA attributes
