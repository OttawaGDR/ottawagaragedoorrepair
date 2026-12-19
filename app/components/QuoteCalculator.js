'use client';

import { useState } from 'react';
import { PHONE, PHONE_HREF } from '../../lib/data';
import Icon from './Icons';

export default function QuoteCalculator({ services }) {
  const [slug, setSlug] = useState('');
  const selected = services.find((s) => s.slug === slug);

  return (
    <section className="section section-white quote-calc-section">
      <div className="container">
        <div className="quote-calc-inner">
          <span className="section-label">Quick Price</span>
          <h2 className="heading-xl reveal">
            Get a <span className="text-orange-ink">Price Range</span>
          </h2>
          <p className="section-intro-p">
            Select your issue below for a typical price range. Final quote after we inspect.
          </p>
          <div className="surface-card quote-calc-card">
            <label htmlFor="quote-service" className="form-label">
              What do you need?
            </label>
            <select
              id="quote-service"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="form-input"
              style={{ width: '100%' }}
            >
              <option value="">Select a service...</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>{s.title}</option>
              ))}
            </select>
            {selected && (
              <div className="quote-calc-result">
                <div className="quote-calc-meta-label">Typical price range</div>
                <div className="quote-calc-price">{selected.price}</div>
                <div className="quote-calc-sub">~{selected.time} · {selected.warranty} warranty</div>
                <a href={PHONE_HREF} className="btn-primary quote-calc-cta">
                  <Icon name="phone" size={18} /> Call {PHONE} for Exact Quote
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
