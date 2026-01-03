import React from 'react'
import { PriceBreakdown } from '../types'

export default function PriceSummary({ p }: { p: PriceBreakdown }) {
  return (
    <div className="panel">
      <h2 className="no-top">Registration Summary</h2>
      <div className="price-row"><span>Base Fee</span><span>₹{p.ticketTotal.toFixed(2)}</span></div>
      <div className="price-row"><span>GST (18%)</span><span>₹{p.gst.toFixed(2)}</span></div>
      <div className="price-row"><span>Equipment Fee</span><span>₹{p.jacketsTotal.toFixed(2)}</span></div>
      <div className="price-row"><span>Coupon Discount</span><span>- ₹{p.discount.toFixed(2)}</span></div>
      <div className="price-row total"><span>Payable</span><span>₹{p.grandTotal.toFixed(2)}</span></div>
    </div>
  )
}
