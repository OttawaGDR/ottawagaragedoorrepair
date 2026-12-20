'use client';

import { useState, useMemo, useEffect } from 'react';
import { PHONE, PHONE_HREF, EMAIL, services, areas } from '../../lib/data';

const TIME_SLOTS = ['9:00 AM', '12:00 PM', '3:00 PM']; // Mon–Fri 9–5, every 3 hours
const SLOT_WINDOWS = { '9:00 AM': 'Morning visit', '12:00 PM': 'Midday visit', '3:00 PM': 'Afternoon visit' };

function getMonthDays(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const days = [];
  const startPad = (first.getDay() + 6) % 7; // Monday = 0
  for (let i = 0; i < startPad; i++) days.push(null);
  for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d));
  return days;
}

function isWeekday(date) {
  if (!date) return false;
  const day = date.getDay();
  return day >= 1 && day <= 5;
}

function isPast(date) {
  if (!date) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

// Local calendar date (YYYY-MM-DD). Using toISOString() shifted the day for
// visitors in time zones ahead of UTC, so the booked date could be off by one.
function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(date) {
  return date.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

const EMPTY_FORM = { name: '', phone: '', email: '', service: '', area: '', message: '' };

export default function BookingPage() {
  const today = useMemo(() => new Date(), []);
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [bookedSlots, setBookedSlots] = useState([]);

  useEffect(() => {
    fetch('/api/booking/slots')
      .then(r => r.json())
      .then(data => setBookedSlots(Array.isArray(data.slots) ? data.slots : []))
      .catch(() => setBookedSlots([]));
  }, []);

  const monthDays = useMemo(() => getMonthDays(year, month), [year, month]);
  const monthLabel = useMemo(() => new Date(year, month).toLocaleDateString('en-CA', { month: 'long', year: 'numeric' }), [year, month]);

  const canPrev = !(year === today.getFullYear() && month === today.getMonth());
  const canNext = month < 11 || year < today.getFullYear() + 1;

  const handlePrev = () => {
    if (!canPrev) return;
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
    setSelectedDate(null);
    setSelectedSlot(null);
  };
  const handleNext = () => {
    if (!canNext) return;
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleDateClick = (date) => {
    if (!date || !isWeekday(date) || isPast(date)) return;
    setSelectedDate(date);
    setSelectedSlot(null);
    setSubmitStatus(null);
  };

  const slotKey = (slot) => (selectedDate ? `${formatDateKey(selectedDate)}|${slot}` : '');
  const availableSlots = selectedDate ? TIME_SLOTS.filter(slot => !bookedSlots.includes(slotKey(slot))) : TIME_SLOTS;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot) {
      setSubmitStatus({ error: !selectedDate ? 'Please pick a date in step 1 and a time in step 2.' : 'Please pick a time slot in step 2.' });
      return;
    }
    if (!formData.name.trim() || !formData.phone.trim() || !formData.service || !formData.area) {
      setSubmitStatus({ error: 'Please fill in your name, phone, service, and area.' });
      return;
    }
    setSubmitStatus(null);
    setSubmitting(true);
    const bookedLabel = `${formatDisplayDate(selectedDate)} at ${selectedSlot}`;
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          date: formatDateKey(selectedDate),
          dateDisplay: formatDisplayDate(selectedDate),
          timeSlot: selectedSlot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Booking request failed');
      setSubmitStatus({ success: true, label: bookedLabel });
      setSelectedDate(null);
      setSelectedSlot(null);
      setFormData(EMPTY_FORM);
      fetch('/api/booking/slots')
        .then(r => r.json())
        .then(d => setBookedSlots(Array.isArray(d.slots) ? d.slots : []))
        .catch(() => {});
    } catch (err) {
      setSubmitStatus({ error: err.message || 'Something went wrong. Please call us to book.' });
    } finally {
      setSubmitting(false);
    }
  };

  const set = (key) => (e) => setFormData(f => ({ ...f, [key]: e.target.value }));

  return (
    <div className="ogdr-page booking-page">
      <section className="ogdr-hero">
        <div className="container">
          <nav className="ogdr-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">›</span>
            <span className="ogdr-breadcrumb-current">Book a visit</span>
          </nav>
          <div className="ogdr-hero-grid">
            <div className="ogdr-hero-copy">
              <span className="section-label">Book a visit</span>
              <h1 className="display-xl ogdr-hero-title">
                BOOK A <span className="text-gradient">SERVICE</span> SLOT
              </h1>
              <p className="ogdr-hero-lead">
                Choose a date and time below (Monday–Friday, 9AM–5PM, every 3 hours). We’ll give you a call to confirm your appointment before the visit.
              </p>
              <p className="booking-confirm-note">✓ We will call you to confirm your appointment.</p>
            </div>
            <ul className="ogdr-hero-points">
              <li>
                <span className="ogdr-point-icon" aria-hidden="true">📅</span>
                <div><strong>Weekday slots</strong><span>Monday–Friday at 9:00 AM, 12:00 PM, or 3:00 PM.</span></div>
              </li>
              <li>
                <span className="ogdr-point-icon" aria-hidden="true">📞</span>
                <div><strong>We call to confirm</strong><span>Your request is confirmed once we speak with you.</span></div>
              </li>
              <li>
                <span className="ogdr-point-icon" aria-hidden="true">🚨</span>
                <div><strong>Urgent? Call instead</strong><span>For same-day or emergency repairs, call <a href={PHONE_HREF}>{PHONE}</a>.</span></div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ogdr-band">
        <div className="container">
          {submitStatus?.success && (
            <div role="status" className="booking-success">
              <span className="booking-success-icon" aria-hidden="true">✓</span>
              <div>
                <strong>Request sent{submitStatus.label ? ` for ${submitStatus.label}` : ''}.</strong>
                <span>We’ll call you to confirm your appointment. Need to change something? Call <a href={PHONE_HREF}>{PHONE}</a>.</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="booking-layout" noValidate={false}>
            <div className="ogdr-card booking-calendar-card">
              <div className="booking-step-head">
                <span className="booking-step-num" aria-hidden="true">1</span>
                <div>
                  <h2 className="ogdr-card-title">Pick a date</h2>
                  <p className="ogdr-card-sub">Available Monday–Friday only</p>
                </div>
              </div>

              <div className="booking-cal-nav">
                <button type="button" className="booking-cal-navbtn" onClick={handlePrev} disabled={!canPrev} aria-label="Previous month">← Prev</button>
                <span className="booking-cal-month" aria-live="polite">{monthLabel}</span>
                <button type="button" className="booking-cal-navbtn" onClick={handleNext} disabled={!canNext} aria-label="Next month">Next →</button>
              </div>

              <div className="booking-cal-grid" role="grid" aria-label="Choose a date">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                  <div key={d} className="booking-cal-dow" aria-hidden="true">{d}</div>
                ))}
                {monthDays.map((date, i) => {
                  const weekday = date && isWeekday(date);
                  const past = date && isPast(date);
                  const selected = selectedDate && date && formatDateKey(date) === formatDateKey(selectedDate);
                  const disabled = !date || !weekday || past;
                  const cls = ['booking-cal-day'];
                  if (!date) cls.push('is-empty');
                  else if (disabled) cls.push('is-disabled');
                  else cls.push('is-available');
                  if (selected) cls.push('is-selected');
                  return (
                    <button
                      key={i}
                      type="button"
                      className={cls.join(' ')}
                      onClick={() => handleDateClick(date)}
                      disabled={disabled}
                      aria-pressed={date ? Boolean(selected) : undefined}
                      aria-label={date ? formatDisplayDate(date) + (disabled ? ' (unavailable)' : '') : undefined}
                    >
                      {date ? date.getDate() : ''}
                    </button>
                  );
                })}
              </div>

              <div className="booking-cal-legend" aria-hidden="true">
                <span><i className="lg-available" /> Available</span>
                <span><i className="lg-selected" /> Selected</span>
                <span><i className="lg-disabled" /> Unavailable</span>
              </div>

              <div className="booking-step-head booking-step-head--time">
                <span className="booking-step-num" aria-hidden="true">2</span>
                <div>
                  <h3 className="ogdr-card-title">Pick a time</h3>
                  <p className="ogdr-card-sub">{selectedDate ? formatDisplayDate(selectedDate) : 'Pick a date first to see available times.'}</p>
                </div>
              </div>
              <div className="booking-slots">
                {availableSlots.map(slot => (
                  <button
                    key={slot}
                    type="button"
                    className={`booking-slot${selectedSlot === slot ? ' is-selected' : ''}`}
                    onClick={() => { setSelectedSlot(slot); setSubmitStatus(null); }}
                    disabled={!selectedDate}
                    aria-pressed={selectedSlot === slot}
                  >
                    <strong>{slot}</strong>
                    <span>{SLOT_WINDOWS[slot]}</span>
                  </button>
                ))}
                {selectedDate && availableSlots.length === 0 && (
                  <p className="booking-noslots">No slots left this day — pick another date.</p>
                )}
              </div>
            </div>

            <div className="ogdr-card booking-details-card">
              <div className="booking-step-head">
                <span className="booking-step-num" aria-hidden="true">3</span>
                <div>
                  <h2 className="ogdr-card-title">Your details</h2>
                  <p className="ogdr-card-sub">We’ll call you to confirm this slot</p>
                </div>
              </div>

              <div className={`booking-summary${selectedDate && selectedSlot ? ' is-ready' : ''}`} aria-live="polite">
                <span className="booking-summary-label">Your slot</span>
                <strong>
                  {selectedDate
                    ? `${formatDisplayDate(selectedDate)}${selectedSlot ? ` · ${selectedSlot}` : ' · pick a time'}`
                    : 'No date selected yet'}
                </strong>
              </div>

              <div className="booking-fields">
                <div className="contact-form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-name">Name *</label>
                    <input id="book-name" className="form-input" type="text" autoComplete="name" placeholder="John Smith" required value={formData.name} onChange={set('name')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-phone">Phone *</label>
                    <input id="book-phone" className="form-input" type="tel" autoComplete="tel" placeholder="(613) 000-0000" required value={formData.phone} onChange={set('phone')} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="book-email">Email</label>
                  <input id="book-email" className="form-input" type="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={set('email')} />
                </div>
                <div className="contact-form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-service">Service *</label>
                    <select id="book-service" className="form-input" required value={formData.service} onChange={set('service')}>
                      <option value="">Select...</option>
                      {services.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="book-area">Area *</label>
                    <select id="book-area" className="form-input" required value={formData.area} onChange={set('area')}>
                      <option value="">Select...</option>
                      {areas.map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="book-message">Brief description (optional)</label>
                  <textarea id="book-message" className="form-input" rows={3} placeholder="e.g. door won't open, spring broke..." style={{ resize: 'vertical', minHeight: 72 }} value={formData.message} onChange={set('message')} />
                </div>
                {submitStatus?.error && <p role="alert" className="form-status form-status--error">{submitStatus.error}</p>}
                <button type="submit" className="btn-primary btn-full" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Request this slot'}
                </button>
                <p className="booking-details-foot">No payment needed now. We call you to confirm before the visit.</p>
              </div>
            </div>
          </form>

          <p className="booking-alt">
            Need a time outside these hours? <a href={PHONE_HREF}>Call {PHONE}</a>, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, or <a href="/contact">send a message</a>.
          </p>
        </div>
      </section>
    </div>
  );
}
