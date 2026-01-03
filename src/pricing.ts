import type { PriceBreakdown } from './types'

const TICKET_PRICE = 1000
const JACKET_PRICE = 100
const GST_RATE = 0.18

export function computePrice(numTravellers: number, coupon?: 'NEW10'|'NEW20'|''): PriceBreakdown {
  const ticketTotal = TICKET_PRICE * numTravellers
  const gst = round2(ticketTotal * GST_RATE)
  const jacketsTotal = JACKET_PRICE * numTravellers
  const discount = computeDiscount(numTravellers, coupon)
  const grandTotal = Math.max(0, round2(ticketTotal + gst + jacketsTotal - discount))
  return { ticketTotal, gst, jacketsTotal, discount, grandTotal }
}

export function computeDiscount(numTravellers: number, coupon?: 'NEW10'|'NEW20'|''): number {
  if (!coupon) return 0
  if (coupon === 'NEW10' && numTravellers >= 2) return 100
  if (coupon === 'NEW20' && numTravellers >= 4) return 200
  return 0
}

function round2(n: number): number { return Math.round(n * 100) / 100 }
