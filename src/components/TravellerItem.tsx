import React from 'react'
import { Traveller } from '../types'

type Props = {
  traveller: Traveller
  onChange: (t: Traveller) => void
  onRemove: () => void
}

export default function TravellerItem({ traveller, onChange, onRemove }: Props) {
  const nameId = `trav-${traveller.id}-name`
  const ageId = `trav-${traveller.id}-age`
  return (
    <div className="card">
      <div className="row">
        <div className="flex-1">
          <label className="label" htmlFor={nameId}>Traveller Name</label>
          <input
            id={nameId}
            className="input"
            placeholder="e.g. Ramesh Kumar"
            value={traveller.name}
            onChange={e => onChange({ ...traveller, name: e.target.value })}
          />
        </div>
        <div className="w-120">
          <label className="label" htmlFor={ageId}>Age</label>
          <input
            id={ageId}
            className="input"
            type="number"
            min={1}
            max={120}
            value={traveller.age}
            onChange={e => onChange({ ...traveller, age: Number(e.target.value) || 0 })}
          />
        </div>
        <div className="align-end">
          <button className="btn" onClick={onRemove}>Remove</button>
        </div>
      </div>
    </div>
  )
}
