import React, { useMemo, useState } from 'react'
import { CheckoutForm, Traveller } from './types'
import { computePrice } from './pricing'
import { isFutureDateISO, isValidPhone10, todayISO, uid } from './utils'
import TravellerItem from './components/TravellerItem'
import PriceSummary from './components/PriceSummary'
import ThumbprintModal from './components/ThumbprintModal'

const initialTraveller = (): Traveller => ({ id: uid(), name: '', age: 0 })

export default function App() {
  const [form, setForm] = useState<CheckoutForm>({
    customerName: '',
    phone: '',
    travelDate: '',
    travellers: [initialTraveller()],
    coupon: '',
    thumbprintConfirmed: false,
  })
  const [showThumb, setShowThumb] = useState(false)
  const [errors, setErrors] = useState<Record<string,string>>({})
  const [success, setSuccess] = useState<{ count: number; amount: number } | null>(null)

  const price = useMemo(() => computePrice(form.travellers.length, form.coupon), [form.travellers.length, form.coupon])
  const couponWarning = useMemo(() => {
    const count = form.travellers.length
    if (form.coupon === 'NEW20' && count < 4) return `Coupon NEW20 not applied: requires 4 travellers, you have ${count}.`
    if (form.coupon === 'NEW10' && count < 2) return `Coupon NEW10 not applied: requires 2 travellers, you have ${count}.`
    return ''
  }, [form.coupon, form.travellers.length])
  const minDate = todayISO()
  const nameId = 'customerName'
  const phoneId = 'phone'
  const dateId = 'travelDate'
  const couponId = 'coupon'

  function update<K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  function updateTraveller(id: string, t: Traveller) {
    setForm(prev => ({ ...prev, travellers: prev.travellers.map(x => x.id === id ? t : x) }))
  }

  function removeTraveller(id: string) {
    setForm(prev => ({ ...prev, travellers: prev.travellers.filter(x => x.id !== id) }))
  }

  function addTraveller() {
    setForm(prev => ({ ...prev, travellers: [...prev.travellers, initialTraveller()] }))
  }

  function validate(): boolean {
    const e: Record<string,string> = {}
    if (!form.customerName.trim()) e.customerName = 'Customer name is required.'
    if (!isValidPhone10(form.phone)) e.phone = 'Phone must be 10 digits.'
    if (!isFutureDateISO(form.travelDate)) e.travelDate = 'Travel date must be in the future.'
    form.travellers.forEach((t, idx) => {
      if (!t.name.trim()) e[`trav_${t.id}_name`] = `Traveller ${idx+1} name required.`
      if (!t.age || t.age < 1) e[`trav_${t.id}_age`] = `Traveller ${idx+1} age invalid.`
    })
    if (!form.thumbprintConfirmed) e.thumb = 'Thumbprint confirmation required.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function submit() {
    if (!validate()) return
    setSuccess({ count: form.travellers.length, amount: price.grandTotal })
  }

  return (
    <>
      <div className="hero">
        <div className="hero-content">
          <div className="hero-badge">Safety Registration</div>
          <h1 className="hero-title">Alert24 Response System</h1>
          <p className="hero-subtitle">Real-world safety systems for rapid response and identity verification.</p>
        </div>
      </div>
      <main className="container" role="main">
        <div className="grid grid-2">
        <div className="panel">
          <h2 className="subhead-tight">Operator Details</h2>
          <div className="row">
            <div className="flex-1">
              <label className="label" htmlFor={nameId}>Operator Name</label>
              <input id={nameId} className="input" placeholder="e.g. Priya Singh" value={form.customerName} onChange={e => update('customerName', e.target.value)} />
              {errors.customerName && <div className="error">{errors.customerName}</div>}
            </div>
          </div>
          <div className="row">
            <div className="flex-1">
              <label className="label" htmlFor={phoneId}>Phone (10 digits)</label>
              <input id={phoneId} className="input" inputMode="numeric" maxLength={10} placeholder="e.g. 9876543210" value={form.phone} onChange={e => update('phone', e.target.value.replace(/\D/g,'').slice(0,10))} />
              {errors.phone && <div className="error">{errors.phone}</div>}
            </div>
          </div>
          <div className="row">
            <div className="flex-1">
              <label className="label" htmlFor={dateId}>Travel Date</label>
              <input id={dateId} className="input" type="date" min={minDate} value={form.travelDate} onChange={e => update('travelDate', e.target.value)} />
              {errors.travelDate && <div className="error">{errors.travelDate}</div>}
            </div>
          </div>

          <h3>Team Members</h3>
          {form.travellers.map((t) => (
            <div key={t.id}>
              <TravellerItem
                traveller={t}
                onChange={(nt) => updateTraveller(t.id, nt)}
                onRemove={() => removeTraveller(t.id)}
              />
              {(errors[`trav_${t.id}_name`]) && <div className="error">{errors[`trav_${t.id}_name`]}</div>}
              {(errors[`trav_${t.id}_age`]) && <div className="error">{errors[`trav_${t.id}_age`]}</div>}
            </div>
          ))}

          <div className="row row-space">
            <button className="btn" onClick={addTraveller}>Add Member</button>
            <span className="badge">Minimum 1 member</span>
          </div>

          <h3>Coupon</h3>
          <div className="row">
            <div className="flex-1">
              <label className="label" htmlFor={couponId}>Apply Coupon</label>
              <select id={couponId} className="input" value={form.coupon || ''} onChange={e => update('coupon', (e.target.value as any))}>
                <option value="">No coupon</option>
                <option value="NEW10">NEW10 (₹100 off, min 2)</option>
                <option value="NEW20">NEW20 (₹200 off, min 4)</option>
              </select>
            </div>
          </div>
          {couponWarning && <div className="error" role="alert">{couponWarning}</div>}

          <h3>Identity Verification</h3>
          <div className="row">
            <button className="btn secondary" onClick={() => setShowThumb(true)}>Verify Identity</button>
            {form.thumbprintConfirmed && <span className="badge">Identity verified</span>}
          </div>
          {errors.thumb && <div className="error">{errors.thumb}</div>}

        </div>

        <div>
          <PriceSummary p={price} />
          <div className="row row-end">
            <button className="btn primary" onClick={submit}>Register & Confirm</button>
          </div>
        </div>
      </div>

      <ThumbprintModal
        open={showThumb}
        onClose={() => setShowThumb(false)}
        onConfirm={() => { setShowThumb(false); update('thumbprintConfirmed', true) }}
      />

      {success && (
        <div className="success-overlay" role="dialog" aria-modal="true" aria-label="Booking confirmed">
          <div className="success-modal">
            <div className="success-icon">✓</div>
            <div className="success-title">Registration confirmed</div>
            <div className="success-meta">Team members: {success.count}</div>
            <div className="success-meta">Registration fee: ₹{success.amount.toFixed(2)}</div>
            <div className="row row-end">
              <button className="btn primary" onClick={() => setSuccess(null)}>Done</button>
            </div>
          </div>
        </div>
      )}
      </main>
    </>
  )
}
